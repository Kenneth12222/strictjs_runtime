
import { terser } from "@rollup/plugin-terser";
import wasm from "@rollup/plugin-wasm";
import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";

export default {
  input: "src/index.js",
  output: {
    file: "dist/strictjs.min.js",
    format: "umd",
    name: "StrictJS",
    sourcemap: true,
  },
  plugins: [
    wasm(),
    resolve(),
    commonjs(),
    terser() // <-- modern minifier
  ],
};
