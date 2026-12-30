import { mkdtemp, readdir, rm, writeFile } from "node:fs/promises";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";

const output = await mkdtemp(path.join(tmpdir(), "morefusion-tests-"));
const tests = (await readdir("src/tests")).filter((name) => name.endsWith(".test.ts"));
const run = (args) => {
  const process = spawnSync(processPath, args, { stdio: "inherit" });
  if (process.error) throw process.error;
  return process.status ?? 1;
};
const processPath = process.execPath;
try {
  // Emit outside the checkout and resolve third-party packages via NODE_PATH.
  await writeFile(path.join(output, "package.json"), '{"type":"commonjs"}');
  process.env.NODE_PATH = [path.resolve("node_modules"), process.env.NODE_PATH].filter(Boolean).join(path.delimiter);
  const compile = run([
    "node_modules/typescript/bin/tsc", "--target", "es2022", "--module", "commonjs",
    "--skipLibCheck", "--outDir", output, ...tests.map((name) => path.join("src/tests", name)),
  ]);
  process.exitCode = compile || run(["--test", ...tests.map((name) => path.join(output, "tests", name.replace(/\.ts$/, ".js")))]);
} finally {
  await rm(output, { recursive: true, force: true });
}
