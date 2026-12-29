import nodeResolve from "@rollup/plugin-node-resolve";
import json from "@rollup/plugin-json";
import typescript from "rollup-plugin-typescript2";
import terser from "@rollup/plugin-terser";
import { getBabelOutputPlugin } from "@rollup/plugin-babel";

const dev = process.env.ROLLUP_WATCH;

export default {
  input: "src/main.ts",
  output: {
    file: "layout-card.js",
    format: "es",
  },
  plugins: [
    nodeResolve(),
    json(),
    // The plugin's default pattern, "*.ts+(|x)", matches nothing with picomatch 2.3.2
    typescript({ include: ["*.ts", "**/*.ts"] }),
    getBabelOutputPlugin({ presets: ["@babel/preset-env"] }),
    !dev && terser({ format: { comments: false } }),
  ],
};
