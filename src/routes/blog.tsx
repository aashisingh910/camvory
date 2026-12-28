import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { MarketingStoryPage } from "@/lib/marketing-story-page";
import { blogPosts } from "@/lib/blog-posts";

const categories = ["All", ...new Set(blogPosts.map((post) => post.category))];

export function BlogIndex() {
  const [category, setCategory] = useState("All");
  const shown = blogPosts.filter((post) => category === "All" || post.category === category);
  const [lead, ...rest] = shown;
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);
  return (
    <main className="story-site bl-site">
      <SiteHeader />
      <section className="bl-masthead">
        <h1>Ideas for busy spaces</h1>
        <p>The CAMVORY AI blog: practical reading on counting, queues, visitor mix and store decisions.</p>
        <div className="blog-filters" role="group" aria-label="Filter articles by topic">
          {categories.map((name) => (
            <button type="button" key={name} aria-pressed={name === category} onClick={() => setCategory(name)}>{name}</button>
          ))}
        </div>
      </section>
      <section className="sp-section">
        <Link className="bl-lead" to={`/blog/${lead.slug}`}>
          <img src={lead.image} alt="" />
          <div>
            <em>{lead.category.toUpperCase()}</em>
            <h2>{lead.title}</h2>
            <p>{lead.introduction}</p>
            <strong>Read the article <ArrowRight size={14} aria-hidden="true" /></strong>
          </div>
        </Link>
        <div className="blog-grid">
          {rest.map((post) => (
            <Link key={post.slug} to={`/blog/${post.slug}`}>
              <img src={post.image} alt="" loading="lazy" />
              <div>
                <em>{post.category.toUpperCase()}</em>
                <h2>{post.title}</h2>
                <p>{post.introduction}</p>
                <strong>Read the article <ArrowRight size={14} aria-hidden="true" /></strong>
              </div>
            </Link>
          ))}
        </div>
      </section>
      <SiteFooter />
    </main>
  );
}

export function BlogPost() {
  const { slug } = useParams();
  const post = blogPosts.find((item) => item.slug === slug);
  useEffect(() => {
    if (post) document.title = `${post.title} | CAMVORY AI`;
    window.scrollTo(0, 0);
  }, [post]);

  if (!post) {
    return (
      <main className="story-site sp-site">
        <SiteHeader />
        <section className="ep-hero"><h1>Article not found</h1><Link to="/blog">Back to the blog</Link></section>
        <SiteFooter />
      </main>
    );
  }

  return (
    <MarketingStoryPage
      category={`BLOG · ${post.category.toUpperCase()}`}
      title={post.title}
      introduction={post.introduction}
      image={post.image}
      imageAlt={post.imageAlt}
      imageWidth={1536}
      imageHeight={1024}
      imageCaption={post.caption}
      sections={post.sections}
      back={{ to: "/blog", label: "Back to the blog" }}
      closing={<p>{post.closing}</p>}
    />
  );
}
