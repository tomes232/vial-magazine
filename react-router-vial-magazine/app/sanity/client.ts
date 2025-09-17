import { createClient } from "@sanity/client";
export const client = createClient({
  projectId: "y2c04zut",
  dataset: "production",
  apiVersion: "2024-01-01",
  useCdn: false,
});
