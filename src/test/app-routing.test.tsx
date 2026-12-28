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
    ["/industries", "People counting for every industry"],
    ["/blog", "Ideas for busy spaces"],
    ["/faq", "Frequently asked questions"],
    ["/dashboard", "CAMVORY AI dashboard"],
    ["/solutions/role/operations", "Store operations"],
    ["/solutions/role/merchandising", "Merchandising"],
    ["/solutions/role/marketing-growth", "Marketing & growth"],
    ["/solutions/role/owners-leaders", "Owners & leaders"],
    ["/solutions/use-case/traffic-index", "Traffic index"],
    ["/solutions/industry/fashion", "Fashion"],
    ["/solutions/industry/jewellery", "Jewellery"],
    ["/solutions/industry/furniture", "Furniture"],
    ["/solutions/industry/supermarkets", "Supermarkets"],
    ["/solutions/industry/shopping-malls", "Shopping malls"],
    ["/solutions/industry/exhibitions", "Events & exhibitions"],
    ["/solutions/industry/temples", "Worship spaces"],
    ["/solutions/industry/retail-stores", "Retail stores"],
    ["/solutions/industry/libraries-museums", "Libraries & museums"],
    ["/solutions/industry/smart-buildings", "Smart buildings"],
    ["/solutions/industry/airports", "Airports"],
    ["/solutions/industry/hotels", "Hotels"],
    ["/solutions/industry/car-showrooms", "Car showrooms"],
    ["/solutions/industry/telecom", "Telecom stores"],
    ["/solutions/industry/theme-parks", "Theme parks"],
    ["/solutions/industry/banks", "Banks"],
    ["/solutions/industry/casinos", "Casinos"],
    ["/solutions/industry/gas-stations", "Gas stations"],
    ["/solutions/industry/duty-free", "Duty-free"],
    ["/solutions/industry/transportation", "Transportation"],
    ["/solutions/industry/real-estate", "Real estate"],
    ["/solutions/industry/restrooms", "Restrooms"],
    ["/solutions/industry/restaurants-bars", "Restaurants & bars"],
    ["/solutions/industry/office-cafeterias", "Office cafeterias"],
    ["/solutions/industry/healthcare", "Healthcare"],
    ["/solutions/industry/betting-offices", "Betting offices"],
    ["/solutions/industry/spa-centres", "Spa centres"],
    ["/solutions/industry/warehouses-logistics", "Warehouses & logistics"],
    ["/solutions/industry/manufacturing", "Manufacturing & factories"],
    ["/solutions/industry/education", "Education"],
    ["/solutions/use-case/footfall-analytics", "People counting"],
    ["/solutions/use-case/heatmaps-dwell", "Heatmap & zone analytics"],
    ["/solutions/use-case/queue-occupancy", "Queue management"],
    ["/solutions/use-case/multi-store-view", "Multi-store view"],
    ["/solutions/use-case/gender-age-recognition", "Gender & age recognition"],
    ["/solutions/use-case/storefront-analytics", "Storefront analytics"],
    ["/solutions/use-case/real-time-occupancy", "Real-time occupancy"],
    ["/solutions/use-case/staff-exclusion", "Staff exclusion"],
    ["/solutions/use-case/sales-context", "Sales context"],
    ["/blog/staff-exclusion-conversion", "Your team walks in and out all day"],
    ["/solutions/industry/airports", "Airports"],
    ["/solutions/use-case/gender-age-recognition", "Gender & age recognition"],
  ])("renders the page for %s", (path, heading) => {
    render(<MemoryRouter initialEntries={[path]}><AppRoutes /></MemoryRouter>);
    expect(screen.getByRole("heading", { level: 1 })).toHaveTextContent(heading);
  });
});
