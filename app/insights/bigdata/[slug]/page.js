import Footer from '../../../components/footer';
import path from 'path';
import fs from 'fs';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import BlogContent from '../../BlogContent';
import Header from '@/app/components/header';

const blogsData = JSON.parse(fs.readFileSync(path.join(process.cwd(), 'posts/data/blogs.json'), 'utf8'));
const allSlugs = blogsData.map((post) => post.slug);

export async function generateStaticParams() {
  return allSlugs.map(slug => ({ slug }));
}

function findMarkdownPath(category, slug) {
  const dirs = ["", category, "01.AI", "02.BigData", "03.Cloud", "04.DevOps", "ai", "bigdata", "cloud", "data", "devops", "newposts", "security"];
  for (const dir of dirs) {
    const p = path.join(process.cwd(), "posts", dir, `${slug}.md`);
    if (fs.existsSync(p)) return p;
  }
  return null;
}

export async function generateMetadata({ params }) {
  const { slug } = params;
  if (!allSlugs.includes(slug)) return { title: 'Post Not Found' };
  const mdPath = findMarkdownPath("bigdata", slug);
  try {
    const file = fs.readFileSync(mdPath, 'utf8');
    const firstLine = file.split('\n')[0];
    const title = firstLine.replace(/^#+\s*/, '') || slug;
    return {
      title,
      description: `Read "${title}"`,
    };
  } catch {
    return { title: 'Post Not Found' };
  }
}

async function getMarkdownContent(slug) {
  const mdPath = findMarkdownPath("bigdata", slug);
  try {
    const file = fs.readFileSync(mdPath, 'utf8');
    return file;
  } catch (e) {
    return null;
  }
}

export default async function BlogPostPage({ params }) {
  const { slug } = params;
  if (!allSlugs.includes(slug)) notFound();
  const markdownContent = await getMarkdownContent(slug);
  if (!markdownContent) {
    notFound();
  }
  const mdPathForEdit = findMarkdownPath("bigdata", slug);
  const relPath = mdPathForEdit ? path.relative(process.cwd(), mdPathForEdit) : `posts/${slug}.md`;
  const githubEditUrl = `https://github.com/mujahed85/mujahed85.github.io/edit/master/${relPath}`;
  return (
    <>
      <Header />
      <main style={{ paddingTop: "100px", minHeight: "85vh" }} className="dark-section">
        <div className="container" style={{ maxWidth: 920 }}>
          <div className="d-flex flex-wrap align-items-center justify-content-between gap-2 mb-4">
            <Link href="/insights/bigdata" className="btn-outline-dark-ui py-2 px-3">
              <i className="bi bi-arrow-left" /> Back to Big Data Insights
            </Link>
            <a href={githubEditUrl} target="_blank" rel="noopener noreferrer" className="btn-outline-dark-ui py-2 px-3">
              Edit on GitHub
            </a>
          </div>
          <article className="dark-card p-4 p-md-5">
            <BlogContent content={markdownContent} />
          </article>
        </div>
      </main>
      <Footer />
    </>
  );
}
