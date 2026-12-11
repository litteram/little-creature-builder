import sourcemaps from "rollup-plugin-include-sourcemaps"
import typescript from "@rollup/plugin-typescript"
import { nodeResolve } from "@rollup/plugin-node-resolve"
import commonjs from "@rollup/plugin-commonjs"

export default {
  input: "src/standalone.tsx",
  output: {
    sourcemap: true,
    file: "standalone.js",
    format: "iife",
  },
  plugins: [
    typescript({ tsconfig: "./tsconfig.json", noEmitOnError: false, jsx: "react", jsxFactory: "html" }),
    nodeResolve(),
    commonjs(),
    sourcemaps(),
  ],
}