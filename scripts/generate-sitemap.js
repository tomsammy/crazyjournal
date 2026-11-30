const fs = require("fs");
const path = require("path");
const matter = require("gray-matter");

const baseUrl = "https://crazyjournal.ng";
const journalsDir = path.join(process.cwd(), "content", "journals");
const files = fs.readdirSync(journalsDir).filter((f) => f.endsWith(".md"));

const urls = [
  { loc: baseUrl, lastmod: new Date().toISOString().split("T")[0], changefreq: "daily", priority: "1.0" },
  { loc: `${baseUrl}/feed`, lastmod: new Date().toISOString().split("T")[0], changefreq: "daily", priority: "0.8" },
  { loc: `${baseUrl}/write`, lastmod: new Date().toISOString().split("T")[0], changefreq: "monthly", priority: "0.5" },
];

files.forEach((f) => {
  const slug = f.replace(/\.md$/, "");
  const fileContents = fs.readFileSync(path.join(journalsDir, f), "utf8");
  const { data } = matter(fileContents);
  const rawDate = data.created || data.date;
  const dateStr =
    rawDate instanceof Date
      ? rawDate.toISOString().split("T")[0]
      : rawDate
      ? String(rawDate)
      : new Date().toISOString().split("T")[0];

  urls.push({
    loc: `${baseUrl}/journals/${slug}`,
    lastmod: dateStr,
    changefreq: "monthly",
    priority: "0.9",
  });
});

let xml = `<?xml version="1.0" encoding="UTF-8"?>\n`;
xml += `<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n`;
for (const u of urls) {
  xml += `  <url>\n`;
  xml += `    <loc>${u.loc}</loc>\n`;
  xml += `    <lastmod>${u.lastmod}</lastmod>\n`;
  xml += `    <changefreq>${u.changefreq}</changefreq>\n`;
  xml += `    <priority>${u.priority}</priority>\n`;
  xml += `  </url>\n`;
}
xml += `</urlset>\n`;

const outPath = path.join(process.cwd(), "public", "sitemap.xml");
fs.writeFileSync(outPath, xml, "utf8");
console.log(`Generated ${outPath} with ${urls.length} URLs`);
