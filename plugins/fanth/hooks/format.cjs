// Formats the edited file with the project's own Prettier. Does nothing if the project has none.
const { spawnSync } = require("child_process");
const { readFileSync } = require("fs");
const path = require("path");

const { tool_input } = JSON.parse(readFileSync(0, "utf8"));
const file = path.resolve(tool_input.file_path);

let packagePath;
try {
  packagePath = require.resolve("prettier/package.json", { paths: [path.dirname(file)] });
} catch {
  process.exit(0);
}

const { bin } = require(packagePath);
const cli = path.join(path.dirname(packagePath), typeof bin === "string" ? bin : bin.prettier);
// Run from the folder that owns node_modules, so its .prettierignore applies
const root = packagePath.split(/[\\/]node_modules[\\/]/)[0];

spawnSync(process.execPath, [cli, "--write", "--ignore-unknown", file], { cwd: root, stdio: "ignore" });
