import path from "node:path";

/** Resolve a decoded relative path only when it remains inside the given directory. */
export function resolveWithinDirectory(directory, relativePath) {
  const base = path.resolve(directory);
  const target = path.resolve(base, relativePath);
  const relative = path.relative(base, target);
  if (relative === ".." || relative.startsWith(".." + path.sep) || path.isAbsolute(relative)) {
    return null;
  }
  return target;
}
