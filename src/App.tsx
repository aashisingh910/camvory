import { useEffect, type ReactNode } from "react";
import { Link, Navigate, Route, Routes } from "react-router-dom";
import HomePage from "./routes/index";
import FootfallCountingGuide from "./routes/insights.footfall-counting-guide";
import FootfallAccuracyGuide from "./routes/insights.ai-footfall-accuracy";
import StoreJourneyCaseStudy from "./routes/case-studies.store-journey";
import PublicSpaceFlowCaseStudy from "./routes/case-studies.public-space-flow";
import SolutionPage from "./components/SolutionPage";
import About from "./routes/about";
import Industries from "./routes/industries";
import Faq from "./routes/faq";
import Dashboard from "./routes/dashboard";
import { BlogIndex, BlogPost } from "./routes/blog";
import { ContactPage } from "./components/EnquiryPages";
import { ResearchDetail, ResearchIndex } from "./components/ResearchViews";

type PageMetadataProps = {
  title: string;
  description: string;
  type?: "website" | "article";
  children: ReactNode;
};

function PageMetadata({ title, description, type = "website", children }: PageMetadataProps) {
  useEffect(() => {
    document.title = title;
    updateMeta('meta[name="description"]', "name", "description", description);
    updateMeta('meta[property="og:title"]', "property", "og:title", title);
    updateMeta('meta[property="og:description"]', "property", "og:description", description);
    updateMeta('meta[property="og:type"]', "property", "og:type", type);
  }, [description, title, type]);

  return children;
}

function updateMeta(selector: string, key: string, name: string, content: string) {
  let meta = document.head.querySelector<HTMLMetaElement>(selector);
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute(key, name);
    document.head.append(meta);
  }
  meta.content = content;
}

export function AppRoutes() {
  return (
    <Routes>
      <Route
        path="/"
        element={
          <PageMetadata
            title="CAMVORY AI — Retail Intelligence from Your Existing CCTV"
            description="Turn existing CCTV cameras into actionable retail intelligence. Understand footfall, store behaviour, and multi-location operations with CAMVORY AI."
          >
            <HomePage />
          </PageMetadata>
        }
      />
      <Route
        path="/insights/footfall-counting-guide"
        element={
          <PageMetadata
            title="Retail Footfall Counting: From Door Counts to Store Decisions | CAMVORY AI"
            description="A practical guide to retail footfall counting, existing CCTV, camera analytics, accuracy factors, privacy and store deployment."
            type="article"
          >
            <FootfallCountingGuide />
          </PageMetadata>
        }
      />
      <Route
        path="/insights/ai-footfall-accuracy"
        element={
          <PageMetadata
            title="AI Footfall Counting Accuracy: CCTV, Sensors and Store Setup | CAMVORY AI"
            description="Learn what affects people-counting accuracy in real stores and how to compare camera analytics with infrared counters."
            type="article"
          >
            <FootfallAccuracyGuide />
          </PageMetadata>
        }
      />
      <Route
        path="/case-studies/store-journey"
        element={
          <PageMetadata
            title="Illustrative Case Study: Reading an In-Store Customer Journey | CAMVORY AI"
            description="An illustrative retail workflow for using existing CCTV to explore visitor paths, zone activity and queue patterns."
            type="article"
          >
            <StoreJourneyCaseStudy />
          </PageMetadata>
        }
      />
      <Route
        path="/case-studies/public-space-flow"
        element={
          <PageMetadata
            title="Illustrative Case Study: Visitor Flow in Public Spaces | CAMVORY AI"
            description="An illustrative public-venue footfall and occupancy planning workflow using supported existing camera views."
            type="article"
          >
            <PublicSpaceFlowCaseStudy />
          </PageMetadata>
        }
      />
      <Route
        path="/solutions/:group/:slug"
        element={
          <PageMetadata title="Solutions | CAMVORY AI" description="How CAMVORY AI turns existing CCTV into retail intelligence for your use case, role or industry.">
            <SolutionPage />
          </PageMetadata>
        }
      />
      <Route
        path="/research"
        element={
          <PageMetadata
            title="Our Research: Retail Computer Vision | CAMVORY AI"
            description="Our research: tracking, camera health, privacy, queues, conversion and forecasting for camera-based retail analytics."
            type="article"
          >
            <ResearchIndex />
          </PageMetadata>
        }
      />
      <Route
        path="/research/:slug"
        element={
          <PageMetadata
            title="Our Research | CAMVORY AI"
            description="Summary, key findings and the full PDF from our research."
            type="article"
          >
            <ResearchDetail />
          </PageMetadata>
        }
      />
      <Route
        path="/about"
        element={<PageMetadata title="About the company | CAMVORY AI" description="About CAMVORY AI, with our company presentation to browse or download."><About /></PageMetadata>}
      />
      <Route
        path="/contact"
        element={<PageMetadata title="Contact & book a demo | CAMVORY AI" description="Contact CAMVORY AI or book a demo to see retail analytics on your own cameras."><ContactPage /></PageMetadata>}
      />
      <Route
        path="/industries"
        element={<PageMetadata title="Industries & solutions | CAMVORY AI" description="People counting, queue, occupancy and visitor analytics for every industry, from retail to airports."><Industries /></PageMetadata>}
      />
      <Route
        path="/blog"
        element={<PageMetadata title="Blog | CAMVORY AI" description="Practical articles on footfall, queues, staff exclusion and visitor analytics."><BlogIndex /></PageMetadata>}
      />
      <Route
        path="/blog/:slug"
        element={<PageMetadata title="Blog | CAMVORY AI" description="An article from the CAMVORY AI blog."><BlogPost /></PageMetadata>}
      />
      <Route
        path="/faq"
        element={<PageMetadata title="FAQs | CAMVORY AI" description="Answers on camera compatibility, footfall counting, integrations and privacy."><Faq /></PageMetadata>}
      />
      <Route
        path="/dashboard"
        element={<PageMetadata title="Dashboard | CAMVORY AI" description="The CAMVORY AI dashboard for cameras, alerts and store performance."><Dashboard /></PageMetadata>}
      />
      <Route path="/book-demo" element={<Navigate to="/contact" replace />} />
      <Route
        path="*"
        element={
          <main className="flex min-h-screen items-center justify-center px-6 text-center">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-muted-foreground">404</p>
              <h1 className="mt-3 text-3xl font-semibold">Page not found</h1>
              <Link className="mt-6 inline-block text-primary underline" to="/">Go home</Link>
            </div>
          </main>
        }
      />
    </Routes>
  );
}

export default function App() {
  return <AppRoutes />;
}