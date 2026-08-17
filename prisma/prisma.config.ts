import path from "node:path";
import { defineConfig } from "prisma/config";

export default defineConfig({
  schema: path.join(__dirname, "schema.prisma"),
  datasource: {
    url: "postgresql://lion:lion_secret@localhost:5432/lion_car_rental?schema=public",
  },
  migrations: {
    seed: "npx tsx prisma/seed.ts",
  },
});
