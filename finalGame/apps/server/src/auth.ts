import type { Express } from "express";
import passport from "passport";
import { Strategy as LocalStrategy } from "passport-local";
import bcrypt from "bcryptjs";
import { z } from "zod";
import prisma from "./lib/prisma";

export const addAuth = (app: Express) => {
  app.use(passport.initialize());

  passport.serializeUser((id, cb) => {
    process.nextTick(() => cb(null, id));
  });

  passport.deserializeUser(async (id: number, cb) => {
    const user = await prisma.user.findUnique({
      where: { id },
      omit: { password: true },
    });

    process.nextTick(() => cb(null, user));
  });

  passport.use(
    new LocalStrategy(
      {
        usernameField: "username",
        passwordField: "password",
      },
      async (username, password, done) => {
        const user = await prisma.user.findFirst({
          where: {
            username,
          },
        });

        if (!user) {
          return done(null, false, {
            message: "Incorrect username or password",
          });
        }

        if (!(await bcrypt.compare(password, user.password))) {
          return done(null, false, {
            message: "Incorrect username or password",
          });
        }

        return done(null, user.id);
      }
    )
  );

  app.post(
    "/api/login",
    passport.authenticate("local", {
      successRedirect: "/main_menu",
    })
  );

  const loginSchema = z
    .object({
      username: z.string(),
      email: z.string().email(),
      password: z.string(),
      confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword);

  app.post("/api/register", async (req, res) => {
    const { success, data } = loginSchema.safeParse(req.body);

    if (!success) {
      res.status(400).json({ message: "Invalid input" });
      return;
    }

    const { username, email, password } = data;

    const existingUser = await prisma.user.findFirst({
      where: {
        OR: [{ username }, { email }],
      },
    });

    if (existingUser) {
      res.status(400).json({ message: "Username or email already taken" });
      return;
    }

    const user = await prisma.user.create({
      data: {
        username,
        email,
        password: await bcrypt.hash(password, 10),
      },
      omit: {
        password: true,
      },
    });

    res.status(201).json(user);
  });

  app.get("/api/logout", (req, res) => {
    req.logout((err) => {
      if (err) {
        console.error("Logout error:", err);
        res.status(500).json({ message: "Logout failed" });
        return;
      }
      return res.redirect("/login");
    });
  });

  app.use(passport.session());
};
