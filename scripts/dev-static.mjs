import { spawn } from "node:child_process";

const port = process.env.PORT || "3000";
const child = spawn(
  process.execPath,
  [
    "node_modules/vite/bin/vite.js",
    "--host",
    "0.0.0.0",
    "--port",
    port,
    "--strictPort",
  ],
  { stdio: "inherit" },
);

child.on("exit", (code) => process.exit(code ?? 0));
