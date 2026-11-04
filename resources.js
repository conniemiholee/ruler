// Edit the text and URLs here, then commit the changes on GitHub.
// Keep the repository name "ruler" so the QR destination stays unchanged.
// Use null while a resource is unavailable; the page will show plain pending text.
const resources = [
  {
    title: "Prototype quick guide",
    description: "Connections, the wire test, comparing liquids, and troubleshooting.",
    url: "X132_Prototype_Quick_Guide.pdf",
    label: "Open the PDF"
  },
  {
    title: "Demonstration video",
    description: "See the setup and the expected red/blue LED behavior.",
    url: null, // Replace null with your quoted YouTube URL when the video is ready.
    label: "Watch the demonstration",
    pending: "Video coming soon"
  },
  {
    title: "Project on GitHub",
    description: "Visit Connie's GitHub for project updates and related work.",
    url: "https://github.com/conniemiholee",
    label: "Visit GitHub"
  }
];

const additionalLinks = [
  {label: "SFSU School of Engineering", url: "https://engineering.sfsu.edu/"},
  {label: "Highland Technology", url: "https://www.highlandtechnology.com/"}
  // Add more links using the same label/url format, with commas between entries.
];

function safeURL(value) {
  if (typeof value !== "string" || !value.trim()) return null;
  try {
    const url = new URL(value, window.location.href);
    return ["https:", "http:"].includes(url.protocol) ? url.href : null;
  } catch { return null; }
}

for (const item of resources) {
  const article = document.createElement("article");
  article.className = "resource";
  const title = document.createElement("h3"); title.textContent = item.title;
  const description = document.createElement("p"); description.textContent = item.description;
  article.append(title, description);
  const url = safeURL(item.url);
  const action = document.createElement(url ? "a" : "span");
  if (url) { action.href = url; action.textContent = item.label; }
  else { action.className = "pending"; action.textContent = item.pending || "Coming soon"; }
  article.append(action);
  document.querySelector("#resources").append(article);
}
for (const item of additionalLinks) {
  const url = safeURL(item.url); if (!url) continue;
  const link = document.createElement("a"); link.href = url; link.textContent = item.label;
  document.querySelector("#links").append(link);
}
