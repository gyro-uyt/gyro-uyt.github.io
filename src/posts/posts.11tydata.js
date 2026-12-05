export default {
  layout: "post.njk",
  tags: ["post"],
  sidebar: true,
  eleventyComputed: {
    permalink: (data) => `/blog/${data.page.fileSlug}/`,
  },
};
