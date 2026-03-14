import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { visionTool } from "@sanity/vision";
import { schemaTypes } from "./schemas";

/**
 * Sanity Studio configuration.
 *
 * ⚠️  UPDATE: Replace 'your-project-id' with your actual Sanity project ID.
 *     Create a project at https://www.sanity.io/manage
 */
export default defineConfig({
  name: "aime-candle-shop",
  title: "Aime Candle Shop",

  projectId: "7mfeu19r", // TODO: Replace with real project ID
  dataset: "production",

  plugins: [structureTool(), visionTool()],

  schema: {
    types: schemaTypes,
  },
});
