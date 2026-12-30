// Run once while the old Vercel site is still online:  node download-images.js   (Node 18+)
const fs = require("fs");
const path = require("path");
const vm = require("vm");

const OLD_SITE = "https://webbie-care-webbiecare.vercel.app";
const sandbox = { window: {} };
vm.runInNewContext(fs.readFileSync(path.join(__dirname, "js/data.js"), "utf8"), sandbox);
const S = sandbox.window.SITE;

const files = [
  ...S.demos.map((d) => `demos/${d.image}.png`),
  ...S.industries.flatMap((i) => i.concepts.map(([f]) => `industries/${i.id}/${f}.png`)),
];

(async () => {
  let saved = 0;
  for (const file of files) {
    try {
      const res = await fetch(`${OLD_SITE}/${file}`);
      if (!res.ok || !String(res.headers.get("content-type")).startsWith("image/")) throw new Error(`HTTP ${res.status}`);
      const target = path.join(__dirname, "images", file);
      fs.mkdirSync(path.dirname(target), { recursive: true });
      fs.writeFileSync(target, Buffer.from(await res.arrayBuffer()));
      saved++;
      console.log("saved ", file);
    } catch (err) {
      console.log("FAILED", file, err.message);
    }
  }
  console.log(`\n${saved} of ${files.length} images saved.`);
})();
