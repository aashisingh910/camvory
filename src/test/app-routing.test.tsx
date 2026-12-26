import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { describe, expect, it } from "vitest";
import { AppRoutes } from "@/App";

describe("App routing", () => {
  it("renders the home page at /", () => {
    render(<MemoryRouter initialEntries={["/"]}><AppRoutes /></MemoryRouter>);
    expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
  });

  it.each([
    ["/insights/footfall-counting-guide", "A footfall counter closes the gap"],
    ["/insights/ai-footfall-accuracy", "A footfall count is only as good"],
    ["/case-studies/store-journey", "From entrance totals to a clearer view"],
    ["/case-studies/public-space-flow", "A thoughtful way to plan visitor flow"],
    ["/about", "Your cameras already see it."],
  ])("renders the page for %s", (path, heading) => {
    render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(heading);
  });
});
