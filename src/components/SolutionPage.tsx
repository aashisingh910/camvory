import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import IndustryPage from "./IndustryPage";
import RolePage from "./RolePage";
import UseCasePage from "./UseCasePage";
import { getSolutionPage } from "@/lib/solution-pages";

export default function SolutionPage() {
  const { group, slug } = useParams();
  const page = getSolutionPage(group, slug);

  useEffect(() => {
    if (page) document.title = `${page.name}: ${page.groupLabel} | CAMVORY AI`;
    window.scrollTo(0, 0);
  }, [page]);

  if (!page) {
    return (
      <main className="story-site sp-site">
        <section className="sp-hero"><h1>Page not found</h1><Link className="rs-btn primary" to="/">Back to home</Link></section>
      </main>
    );
  }

  if (page.group === "industry") return <IndustryPage page={page} />;
  if (page.group === "role") return <RolePage page={page} />;
  return <UseCasePage page={page} />;
}
