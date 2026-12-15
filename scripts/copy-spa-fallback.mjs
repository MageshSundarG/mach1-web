import { copyFile, access, readFile, writeFile } from "node:fs/promises";
import { constants } from "node:fs";
import path from "node:path";

const distDir = path.resolve("dist");
const indexPath = path.join(distDir, "index.html");
const fallbackPath = path.join(distDir, "404.html");
const privacyPath = path.join(distDir, "privacy-policy.html");

try {
  await access(indexPath, constants.F_OK);
  await copyFile(indexPath, fallbackPath);
  console.log("Created SPA fallback: dist/404.html");

  // Cloudflare Pages serves 404.html with a 404 status. The privacy policy needs its own
  // file so app stores and crawlers get a 200 and the page's own title and canonical URL.
  const title = "MACH1 Privacy Policy | Wavionix Technologies Inc.";
  const description =
    "How Wavionix Technologies Inc. collects, uses, protects and processes personal information through MACH1.";
  const html = (await readFile(indexPath, "utf8"))
    .replace(/<title>[^<]*/, `<title>${title}`)
    .replace(/((?:og|twitter):title"\s+content=")[^"]*/g, `$1${title}`)
    .replace(/(description"\s+content=")[^"]*/g, `$1${description}`)
    .replaceAll('"https://mach1wave.com/"', '"https://mach1wave.com/privacy-policy"');
  await writeFile(privacyPath, html);
  console.log("Created dist/privacy-policy.html");
} catch (error) {
  console.error("Unable to create SPA fallback.", error);
  process.exitCode = 1;
}
