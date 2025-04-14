import { test, expect } from "@playwright/test";

test.describe("auth", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
  });

  test("register", async ({ page }) => {
    await page
      .getByRole("link", { name: "Don't have an account? Create" })
      .click();
    await page.getByRole("textbox", { name: "Username" }).fill("endtoendtest");
    await page
      .getByRole("textbox", { name: "Email" })
      .fill("endtoendtest@email.com");
    await page
      .getByRole("textbox", { name: "Password", exact: true })
      .fill("123456");
    await page
      .getByRole("textbox", { name: "Confirm Password" })
      .fill("123456");
    await page.getByRole("button", { name: "Create Account" }).click();
    await expect(
      page.getByRole("heading", { name: "The Ultimate Last Game" })
    ).toBeVisible();
  });

  test("login", async ({ page }) => {
    await page
      .getByRole("textbox", { name: "Enter username" })
      .fill("endtoendtest");
    await page.getByRole("textbox", { name: "Enter password" }).fill("123456");
    await page.getByRole("button", { name: "Login" }).click();
    await expect(
      page.getByRole("heading", { name: "The Ultimate Last Game" })
    ).toBeVisible();
  });
});

test.describe("game menu", () => {
  // login
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("textbox", { name: "Enter username" })
      .fill("endtoendtest");
    await page.getByRole("textbox", { name: "Enter password" }).fill("123456");
    await page.getByRole("button", { name: "Login" }).click();
  });

  test("create and load game", async ({ page }) => {
    await page.getByRole("link", { name: "New Game" }).click();
    await expect(
      page.getByRole("heading", { name: "Create Campaign & Character" })
    ).toBeVisible();
    await page
      .getByRole("textbox", { name: "Setting / Locale" })
      .fill("Castle");
    await page.getByRole("textbox", { name: "Name", exact: true }).fill("John");
    await page
      .getByRole("textbox", { name: "Description" })
      .fill("A big burly man");
    await page
      .getByRole("button", { name: "Create Campaign & Character" })
      .click();
    await expect(page.getByText("Setting: Castle")).toBeVisible();
    await expect(page.getByText("Character: John")).toBeVisible();
  });

  test("light mode", async ({ page }) => {
    await page.getByRole("link", { name: "Settings" }).click();
    await expect(
      page.getByRole("heading", { name: "Settings" })
    ).toBeVisible();
    await page.getByRole("button", { name: "Light" }).click();
  });

  test("dark mode", async ({ page }) => {
    await page.getByRole("link", { name: "Settings" }).click();
    await expect(
      page.getByRole("heading", { name: "Settings" })
    ).toBeVisible();
    await page.getByRole("button", { name: "Dark" }).click();
  });

  test("load game page", async ({ page }) => {
    await page.getByRole("link", { name: "Load Game" }).click();
    await expect(page.getByText("Setting: Castle")).toBeVisible();
    await expect(page.getByText("Character: John")).toBeVisible();
  });

  test("open saved game", async ({ page }) => {
    await page.getByRole("link", { name: "Load Game" }).click();
    await page.getByText("Setting: CastleCharacter:").click();
    await expect(page.getByText("Player Level1")).toBeVisible();
  });
});

test.describe("play game", () => {
  // login and load game
  test.beforeEach(async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("textbox", { name: "Enter username" })
      .fill("endtoendtest");
    await page.getByRole("textbox", { name: "Enter password" }).fill("123456");
    await page.getByRole("button", { name: "Login" }).click();
    await page.getByRole("link", { name: "Load Game" }).click();
    await page.getByText("Setting: CastleCharacter:").click();
  });

  test("click on option", async ({ page }) => {
    await page.getByTestId("action-0").click();
    await page.getByRole("button", { name: "Roll D20" }).click();
    await page.getByRole("button", { name: "Save and Exit" }).click();
    await expect(
      page.getByRole("heading", { name: "My Campaigns" })
    ).toBeVisible();
  });
});
