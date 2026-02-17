export default {
  root: "src/",
  publicDir: "../static/",
  base: "./",
  build: {
    outDir: "../dist", // Moves the output folder to the project root
    emptyOutDir: true, // Required since outDir is outside of root
  },
};
