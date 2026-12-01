// Build the same App Router page as a portable HTML document after the standard static export.
import { build } from "esbuild";
import { mkdtemp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, extname, join, relative, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { parse, serializeOuter } from "parse5";
import postcss from "postcss";
import tailwind from "@tailwindcss/postcss";

const root = fileURLToPath(new URL("../", import.meta.url));
const destination = resolve(process.argv[2] ?? "dist/index.html");
const types = {
  ".webp": "image/webp", ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg",
  ".svg": "image/svg+xml", ".avif": "image/avif", ".gif": "image/gif", ".ico": "image/x-icon",
  ".woff2": "font/woff2", ".woff": "font/woff", ".ttf": "font/ttf", ".pdf": "application/pdf"
};
const publicDir = join(root, "public");
const assetFiles = (await readdir(publicDir, { recursive: true, withFileTypes: true }))
  .filter(file => file.isFile() && types[extname(file.name)]);
const assets = new Map();
for (const file of assetFiles) {
  const absolute = join(file.parentPath, file.name);
  const key = "/" + relative(publicDir, absolute).split("\\").join("/");
  const data = await readFile(absolute);
  assets.set(key, `data:${types[extname(file.name)]};base64,${data.toString("base64")}`);
}
function rewriteCssUrls(text) {
  return text.replace(/url\(\s*(["']?)([^)'"]+)\1\s*\)/g, (original, _quote, rawPath) => {
    const normalized = "/" + rawPath.trim().replace(/^\.?\//, "");
    const url = assets.get(normalized);
    return url ? `url("${url}")` : original;
  });
}

const jsxBridge = {
  name: "portable-public-assets",
  setup(builder) {
    builder.onResolve({ filter: /^portfolio-jsx\/jsx-runtime$/ }, () => ({
      path: "jsx-runtime", namespace: "portfolio-assets"
    }));
    builder.onLoad({ filter: /.*/, namespace: "portfolio-assets" }, () => ({
      resolveDir: root,
      contents: `
        import {jsx as reactJsx, jsxs as reactJsxs, Fragment} from "react/jsx-runtime";
        export {Fragment};
        function resolveAsset(value) {
          if (typeof value!=="string") return value;
          const key="/"+value.replace(/^\\.?\\//,"");
          return globalThis.portfolioEmbeddedAssets?.[key] ?? value;
        }
        function propsWithAssets(props) {
          if (!props) return props;
          let next = props;
          for (const key of ["src","href","poster","data","xlinkHref"]) {
            const val = resolveAsset(props[key]);
            if (val !== props[key]) {
              if (next === props) next = {...props};
              next[key] = val;
            }
          }
          return next;
        }
        export const jsx=(type,props,key)=>reactJsx(type,propsWithAssets(props),key);
        export const jsxs=(type,props,key)=>reactJsxs(type,propsWithAssets(props),key);
      `
    }));
    builder.onLoad({filter:/\.css$/}, async args => {
      let source = await readFile(args.path, "utf8");
      if (source.includes("tailwindcss")) {
        const result = await postcss([tailwind({ base: root })]).process(source, { from: args.path });
        source = result.css;
      }
      return { contents: rewriteCssUrls(source), loader: args.path.endsWith(".module.css") ? "local-css" : "css",
               resolveDir: dirname(args.path) };
    });
  }
};

const scratch = await mkdtemp(join(root, ".portable-"));
try {
  const exported = parse(await readFile(join(root, "out/index.html"), "utf8"));
  const html = exported.childNodes.find(n => n.tagName === "html");
  const head = html.childNodes.find(n => n.tagName === "head");
  const body = html.childNodes.find(n => n.tagName === "body");
  const attrs = node => Object.fromEntries(node.attrs.map(a => [a.name,a.value]));
  const exportHead = head.childNodes.filter(node => {
    if (["meta","title"].includes(node.tagName)) return true;
    if (node.tagName === "script") {
      return !attrs(node).src && !(node.childNodes?.[0]?.value ?? "").includes("self.__next");
    }
    return node.tagName === "link" && ["icon", "canonical"].includes(attrs(node).rel);
  }).map(node => {
    if (node.tagName === "link") {
      const href = node.attrs.find(a => a.name === "href");
      if (href && assets.has(href.value)) href.value=assets.get(href.value);
    }
    return serializeOuter(node);
  }).join("\n");
  const shared = {
    absWorkingDir:root, bundle:true, minify:true, target:"es2022", legalComments:"inline",
    jsx:"automatic", jsxImportSource:"portfolio-jsx", plugins:[jsxBridge],
    define:{"process.env.NODE_ENV":'"production"', "process.env.NEXT_PUBLIC_CONTACT_ENDPOINT":'""'},
    logLevel:"warning"
  };
  const entry = renderer => ({
    contents:`import "./app/globals.css"; import Page from "./app/page"; ${renderer}`,
    resolveDir:root, loader:"tsx"
  });
  const serverFile=join(scratch,"render.mjs");
  await build({...shared, platform:"node", format:"esm", outfile:serverFile,
    external:["react","react/*","react-dom","react-dom/*","framer-motion","lucide-react","three","three/*","@react-three/fiber"],
    stdin:entry('import {renderToString} from "react-dom/server"; export function render(){return renderToString(<Page/>)}')
  });
  const client = await build({...shared, platform:"browser", format:"iife", write:false,
    outfile:join(scratch,"portfolio.js"),
    stdin:entry('import {hydrateRoot} from "react-dom/client"; hydrateRoot(document.getElementById("portfolio-root"), <Page/>);')
  });
  const css = client.outputFiles.find(f=>f.path.endsWith(".css")).text;
  const js = client.outputFiles.find(f=>f.path.endsWith(".js")).text;

  const jsAssets = Object.fromEntries([...assets].filter(([path]) =>
    !/\.(woff2?|ttf)$/.test(path) && !/\/(opengraph|open-graph|og|social-preview)([.-]|$)/.test(path)
  ));
  globalThis.portfolioEmbeddedAssets=jsAssets;
  const {render} = await import(pathToFileURL(serverFile).href);
  const markup=render();
  delete globalThis.portfolioEmbeddedAssets;
  const attrString = node => node.attrs
    .map(({name,value})=>` ${name}="${value.replaceAll("&","&amp;").replaceAll('"',"&quot;")}"`).join("");
  const safeJs = js.replace(/<\/script/gi,"<\\/script");
  const output = `<!doctype html>\n<html${attrString(html)}><head>${exportHead}
<style>${css}</style></head><body${attrString(body)}><div id="portfolio-root">${markup}</div>
<script>globalThis.portfolioEmbeddedAssets=${JSON.stringify(jsAssets).replaceAll("<","\\u003c")};</script>
<script>${safeJs}</script></body></html>`;
  await mkdir(dirname(destination),{recursive:true});
  await writeFile(destination,output);
  console.log(`Portable portfolio written to ${destination}`);
} finally {
  await rm(scratch,{force:true,recursive:true});
}
