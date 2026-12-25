import * as esbuild from "esbuild";
import fs from "node:fs";

const isDebug = process.env.NODE_ENV === 'development';

const buildOptions: esbuild.BuildOptions = {
    entryPoints: ["src/index.mts"],
    bundle: true,
    minify: !isDebug,
    format: "esm",
    outfile: "dist/index.mjs"
}

//if (!isDebug) {
    await esbuild.build(buildOptions);
//} else {
    //const context = await esbuild.context(buildOptions);
    //await context.watch();
//}