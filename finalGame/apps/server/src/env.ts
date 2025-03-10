import { EnvType, load } from "ts-dotenv";

export type Env = EnvType<typeof schema>;

export const schema = {
  GEMINI_KEY: String,
  SESSION_SECRET: String,
};

export let env: Env;

export function loadEnv(): void {
  env = load(schema);
}
