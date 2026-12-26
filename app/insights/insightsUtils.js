import fs from "fs";
import path from "path";

const POSTS_DIRS = [
  "",
  "01.AI",
  "02.BigData",
  "03.Cloud",
  "04.DevOps",
  "ai",
  "bigdata",
  "cloud",
  "data",
  "devops",
  "newposts",
  "security",
];

const AI_TAG_RE = /(\bai\b|artificial intelligence|genai|machine learning|deep learning|llm|aiops)/i;
const BIGDATA_TAG_RE = /(\bbig\s*data\b|spark|databricks|hadoop|kafka|etl|lakehouse|parquet|orc|graph database|analytics)/i;
const DEVOPS_TAG_RE = /(devops|devsecops|docker|kubernetes|ci\/cd|terraform|ansible)/i;
const CLOUD_TAG_RE = /(cloud|aws|azure|gcp|serverless)/i;

export function findMarkdownPath(category, slug) {
  const dirs = [category, ...POSTS_DIRS.filter((d) => d !== category)];
  for (const dir of dirs) {
    const p = path.join(process.cwd(), "posts", dir, `${slug}.md`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

function classifyDomain(post) {
  const slug = (post.slug || "").toLowerCase();
  const title = (post.title || "").toLowerCase();
  // Prefer explicit numbered folder if present
  if (fs.existsSync(path.join(process.cwd(), "posts", "02.BigData", `${post.slug}.md`))) return "bigdata";
  if (fs.existsSync(path.join(process.cwd(), "posts", "04.DevOps", `${post.slug}.md`))) return "devops";
  if (fs.existsSync(path.join(process.cwd(), "posts", "03.Cloud", `${post.slug}.md`))) return "cloud";
  if (fs.existsSync(path.join(process.cwd(), "posts", "01.AI", `${post.slug}.md`))) return "ai";

  // Explicit article overrides
  if (slug.includes("policy-driven-cloud-pricing") || title.includes("policy-driven cloud pricing")) return "bigdata";

  // Check explicit title/slug domain before tags
  if (slug.includes("big-data") || title.includes("big data") || title.includes("databricks") || title.includes("spark")) return "bigdata";
  if (slug.includes("devops") || title.includes("devops") || title.includes("docker") || title.includes("kubernetes")) return "devops";
  if (slug.includes("cloud") || title.includes("cloud")) return "cloud";

  const tags = Array.isArray(post.tags) ? post.tags : [];
  if (tags.some((t) => AI_TAG_RE.test(t))) return "ai";
  if (tags.some((t) => DEVOPS_TAG_RE.test(t))) return "devops";
  if (tags.some((t) => BIGDATA_TAG_RE.test(t))) return "bigdata";
  if (tags.some((t) => CLOUD_TAG_RE.test(t))) return "cloud";
  return null;
}

export function getDomainPosts(targetDomain) {
  const blogsData = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), "posts/data/blogs.json"), "utf8")
  );
  const seen = new Set();
  const result = [];

  for (const post of blogsData) {
    if (!post.slug || seen.has(post.slug)) continue;
    seen.add(post.slug);
    if (!findMarkdownPath(targetDomain, post.slug)) continue;
    if (classifyDomain(post) === targetDomain) {
      result.push(post);
    }
  }

  return result;
}
