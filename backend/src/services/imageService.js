const axios = require("axios");

async function imageForPlace(name) {
  try {
    const q = encodeURIComponent(name);
    const sUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=original&titles=${q}&origin=*`;
    const res = await axios.get(sUrl);
    const pages = res.data.query?.pages;
    if (!pages) return null;
    for (const k in pages) {
      const page = pages[k];
      if (page?.original?.source) return page.original.source;
    }
    const searchUrl = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${q}&format=json&origin=*`;
    const s2 = await axios.get(searchUrl);
    const firstTitle = s2.data?.query?.search?.[0]?.title;
    if (!firstTitle) return null;
    const pageUrl = `https://en.wikipedia.org/w/api.php?action=query&format=json&prop=pageimages&piprop=original&titles=${encodeURIComponent(
      firstTitle
    )}&origin=*`;
    const p2 = await axios.get(pageUrl);
    const pages2 = p2.data.query.pages;
    for (const k in pages2) {
      const page = pages2[k];
      if (page?.original?.source) return page.original.source;
    }
    return null;
  } catch (err) {
    console.error("Image service error:", err.message);
    return null;
  }
}

module.exports = { imageForPlace };
