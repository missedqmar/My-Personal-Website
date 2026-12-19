const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const root = path.resolve(__dirname, "..");

for (const page of ["index.html", "projects.html"]) {
  test(page + " links to existing local files and sections", () => {
    const html = fs.readFileSync(path.join(root, page), "utf8");
    const links = html.matchAll(/\b(?:href|src|poster)="([^"]*)"/g);
    for (const [, link] of links) {
      if (/^(https?:|mailto:)/.test(link)) continue;
      assert.ok(link, "Empty link on " + page);
      const [file, id] = link.split("#");
      const target = path.join(root, file || page);
      assert.ok(fs.existsSync(target), link);
      if (id) {
        const text = fs.readFileSync(target, "utf8");
        assert.ok(text.includes('id="' + id + '"'), link);
      }
    }
  });
}
