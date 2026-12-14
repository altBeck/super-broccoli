// Run with node scripts/check-puplar-drafts.mjs after next build, while both studies are drafts.
import assert from "node:assert/strict";
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { parse } from "node:path";

const output = (file) => readFileSync(`.next/server/app/${file}`, "utf8");
for (const page of ["index.html", "work/continuity.html", "sitemap.xml.body"]) {
  assert.doesNotMatch(output(page), /\/work\/puplar-(mobile|desktop)/, `Draft link found on ${page}`);
}
assert.match(output("work/continuity.html"), /href="\/#project-puplar-mobile"/);
for (const platform of ["mobile", "desktop"]) {
  const route = `work/puplar-${platform}`;
  assert.equal(JSON.parse(output(`${route}.meta`)).status, 404, `${route} must stay unpublished`);
  assert.doesNotMatch(output(`${route}.html`), /class="case-study puplar-study/);
}

const publicDrafts = "public/case-studies/puplar";
if (existsSync(publicDrafts)) {
  assert.deepEqual(readdirSync(publicDrafts), [], "Draft assets in public are served even when the pages return 404");
}
const media = readdirSync(".next/static/media");
for (const filename of readdirSync("src/images/projects/puplar-studies")) {
  const { name, ext } = parse(filename);
  const emitted = media.filter((file) => file.startsWith(name + ".") && file.endsWith(ext));
  const source = readFileSync(`src/images/projects/puplar-studies/${filename}`);
  for (const file of emitted) {
    assert(!readFileSync(`.next/static/media/${file}`).equals(source), `Published draft asset: ${file}`);
  }
}
console.log("Both Puplar drafts are excluded from public navigation, pages and media.");
