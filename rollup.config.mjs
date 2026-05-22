import resolve from "@rollup/plugin-node-resolve";
import commonjs from "@rollup/plugin-commonjs";
import typescript from "@rollup/plugin-typescript";
import terser from "@rollup/plugin-terser";

export default {
  input: "src/battery-array-card.ts",
  output: {
    file: "dist/battery-array-card.js",
    format: "es",
    sourcemap: false,
  },
  plugins: [
    resolve(),
    commonjs(),
    typescript({ tsconfig: "./tsconfig.json" }),
    terser({
      format: { comments: false },
      compress: {
        passes: 2,
        unsafe: false,
        pure_funcs: [],
      },
      mangle: true,
      module: true,
      ecma: 2020,
    }),
  ],
};
