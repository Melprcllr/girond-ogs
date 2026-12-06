
import process from "node:process";
import { defineConfig, devices } from "@playwright/test";

export default defineConfig({
    testDir: "./e2e",
    fullyParallel: false,
    retries: 0,
    reporter: "list",

    use: {
        baseURL: process.env.PLAYWRIGHT_BASE_URL ?? "https://test.girondogs.fr",
        trace: "retain-on-failure",
        screenshot: "only-on-failure",
    },

    projects: [
        {
            name: "chromium",
            use: { ...devices["Desktop Chrome"] },
        },
    ],
});
