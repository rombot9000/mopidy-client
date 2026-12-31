import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    build: {
        outDir: "../mopidy_material_client/public",
    },
    resolve: {
        tsconfigPaths: true,
    },
});
