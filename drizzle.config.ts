//import { Config, readConfig, setUser } from 'src/config.js';
import { defineConfig } from "drizzle-kit";

export default defineConfig({
  schema: "src/lib/db/schema/schema.ts",
  out: "src/lib/db/migrations",
  dialect: "postgresql",
  dbCredentials: {
    url: "postgres://postgres:postgres@localhost:5432/gator?sslmode=disable",
  },
});

