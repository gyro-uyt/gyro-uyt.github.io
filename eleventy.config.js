import markdownIt from "markdown-it";
import container from "markdown-it-container";

export default function (eleventyConfig) {
  /* ---------- Markdown setup ---------- */
  const md = markdownIt({ html: true, linkify: true });
  const esc = md.utils.escapeHtml;

  // In posts, write ## for sections and ### for sub-sections (rendered as h3/h4;
  // the page title is the h2).
  md.core.ruler.push("shift_headings", (state) => {
    for (const t of state.tokens) {
      if (t.type === "heading_open" || t.type === "heading_close") {
        t.tag = "h" + Math.min(6, Number(t.tag[1]) + 1);
      }
    }
  });

  // ```lang filename   ->  code window with caption bar
  md.renderer.rules.fence = (tokens, idx) => {
    const t = tokens[idx];
    const [lang = "", ...rest] = t.info.trim().split(/\s+/);
    return `<div class="code"><div class="cap"><span>${esc(rest.join(" "))}</span><span>${esc(lang)}</span></div><pre><code>${esc(t.content)}</code></pre></div>\n`;
  };

  // Scrollable tables on small screens
  md.renderer.rules.table_open = () => '<div class="tablewrap"><table>\n';
  md.renderer.rules.table_close = () => "</table></div>\n";

  // ::: note / ::: nix / ::: warn  ...  :::
  const labels = { note: "Note", nix: "NixOS", warn: "Warning" };
  for (const name of Object.keys(labels)) {
    md.use(container, name, {
      render(tokens, idx) {
        return tokens[idx].nesting === 1
          ? `<div class="note${name === "note" ? "" : " " + name}"><b>${labels[name]}</b><div>\n`
          : "</div></div>\n";
      },
    });
  }
  eleventyConfig.setLibrary("md", md);

  /* ---------- Filters ---------- */
  eleventyConfig.addFilter("dateISO", (d) => new Date(d).toISOString().slice(0, 10));
  eleventyConfig.addFilter("readTime", (html) => {
    const words = String(html || "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
    return Math.max(1, Math.round(words / 200));
  });

  /* ---------- Collections ---------- */
  // One entry per topic, for the /topics/<name>/ pages
  eleventyConfig.addCollection("topicList", (api) => {
    const map = new Map();
    for (const p of api.getFilteredByTag("post")) {
      for (const t of p.data.topics || []) {
        if (!map.has(t)) map.set(t, []);
        map.get(t).push(p);
      }
    }
    return [...map]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([topic, posts]) => ({ topic, posts: posts.slice().reverse() }));
  });

  // Sidebar tree: section -> topics with post counts (counted automatically)
  eleventyConfig.addCollection("tree", (api) => {
    const secs = {};
    for (const p of api.getFilteredByTag("post")) {
      const s = p.data.section || "misc";
      for (const t of p.data.topics || []) {
        secs[s] ??= {};
        secs[s][t] = (secs[s][t] || 0) + 1;
      }
    }
    return Object.keys(secs).sort().map((section) => ({
      section,
      topics: Object.entries(secs[section])
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([name, count]) => ({ name, count })),
    }));
  });

  eleventyConfig.addPassthroughCopy({ "src/css": "css", "src/images": "images" });

  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: false, // so {{ }} in code samples is never touched
    htmlTemplateEngine: "njk",
  };
}
