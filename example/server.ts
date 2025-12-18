import { join } from "path";

const PROJECT_ROOT = import.meta.dir + "/..";
const EXAMPLE_DIR = join(PROJECT_ROOT, "example");

const server = Bun.serve({
  port: 3000,
  async fetch(req) {
    const url = new URL(req.url);
    let pathname = url.pathname;

    // Serve index.html for root
    if (pathname === "/") {
      pathname = "/index.html";
    }

    // Handle TypeScript/TSX files - bundle them on the fly
    if (pathname.endsWith(".tsx") || pathname.endsWith(".ts")) {
      try {
        const filePath = join(EXAMPLE_DIR, pathname);
        const result = await Bun.build({
          entrypoints: [filePath],
          format: "esm",
          target: "browser",
          sourcemap: "inline",
        });

        if (result.success && result.outputs.length > 0) {
          const output = result.outputs[0]!;
          const text = await output.text();
          return new Response(text, {
            headers: {
              "Content-Type": "application/javascript",
              "Cache-Control": "no-cache",
            },
          });
        } else {
          console.error("Build errors:", result.logs);
          return new Response(`Build failed: ${result.logs.join("\n")}`, {
            status: 500,
          });
        }
      } catch (error) {
        console.error("Error bundling:", error);
        return new Response(`Error: ${error}`, { status: 500 });
      }
    }

    // Serve static files from example directory
    try {
      const filePath = join(EXAMPLE_DIR, pathname);
      const file = Bun.file(filePath);
      
      if (await file.exists()) {
        return new Response(file);
      }
    } catch {
      // File not found
    }

    return new Response("Not Found", { status: 404 });
  },
});

console.log(`
🚀 Dev server running at http://localhost:${server.port}

  Open your browser to test the example app.
  Press Ctrl+C to stop.
`);
