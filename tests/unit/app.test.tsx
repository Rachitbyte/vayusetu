import { fireEvent, render, screen } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { App } from "../../src/app/App";

function mockHealthSuccess() {
  vi.spyOn(globalThis, "fetch").mockResolvedValue(
    new Response(
      JSON.stringify({
        status: "ok",
        service: "vayusetu",
        version: "0.1.0",
        environment: "test",
        timestamp: "2026-11-26T12:00:00.000Z",
      }),
      { status: 200, headers: { "Content-Type": "application/json" } }
    )
  );
}

describe("Phase 1 Design System & Responsive Shell", () => {
  beforeEach(() => {
    window.localStorage.clear();
    document.documentElement.classList.remove("dark");
    document.documentElement.lang = "en";
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders skip link, VayuSetu branding, honest empty AQI state, and live API health", async () => {
    mockHealthSuccess();
    render(<App />);

    expect(screen.getByRole("link", { name: /skip to main content/i })).toBeInTheDocument();
    expect(screen.getAllByText(/VayuSetu/i).length).toBeGreaterThan(0);
    expect(
      screen.getByText(/Choose your location to view live station readings/i)
    ).toBeInTheDocument();
    expect(screen.getByText(/Smart Air Day Planner/i)).toBeInTheDocument();

    expect(await screen.findByText(/API Health: Online \(v0\.1\.0\)/i)).toBeInTheDocument();
  });

  it("switches between English and Hindi and updates html lang + localStorage", async () => {
    mockHealthSuccess();
    render(<App />);
    await screen.findByText(/API Health: Online \(v0\.1\.0\)/i);

    const hindiBtn = screen.getByRole("button", { name: "हिन्दी" });
    fireEvent.click(hindiBtn);

    expect(document.documentElement.lang).toBe("hi");
    expect(window.localStorage.getItem("vayusetu_language")).toBe("hi");
    expect(screen.getByText(/लाइव स्टेशन डेटा देखने के लिए लोकेशन चुनें/)).toBeInTheDocument();
    expect(screen.getByText(/स्मार्ट एयर डे प्लानर/)).toBeInTheDocument();

    const enBtn = screen.getByRole("button", { name: "EN" });
    fireEvent.click(enBtn);
    expect(document.documentElement.lang).toBe("en");
  });

  it("toggles light and dark theme cleanly", async () => {
    mockHealthSuccess();
    render(<App />);
    await screen.findByText(/API Health: Online \(v0\.1\.0\)/i);

    const themeBtn = screen.getByRole("button", { name: /switch color theme/i });
    const initialDark = document.documentElement.classList.contains("dark");
    fireEvent.click(themeBtn);
    expect(document.documentElement.classList.contains("dark")).toBe(!initialDark);
    expect(window.localStorage.getItem("vayusetu_theme")).toBe(initialDark ? "light" : "dark");
  });

  it("navigates across Today, Indoor Air, Better Choices, and Learn views", async () => {
    mockHealthSuccess();
    render(<App />);
    await screen.findByText(/API Health: Online \(v0\.1\.0\)/i);

    fireEvent.click(screen.getAllByRole("button", { name: "Indoor Air" })[0]);
    expect(screen.getByRole("heading", { name: "Indoor Air Coach" })).toBeInTheDocument();
    expect(screen.getByText(/Avoid ozone-generating air cleaners/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "Better Choices" })[0]);
    expect(screen.getByRole("heading", { name: "Better Choices" })).toBeInTheDocument();
    expect(screen.getByText(/Lower emissions vs\. lower personal exposure/i)).toBeInTheDocument();

    fireEvent.click(screen.getAllByRole("button", { name: "Learn" })[0]);
    expect(screen.getByRole("heading", { name: /Learn & Indian AQI Guide/i })).toBeInTheDocument();
    expect(screen.getAllByText(/0–50/).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/401–500/).length).toBeGreaterThan(0);

    // Toggle an FAQ item
    const secondFaq = screen.getByRole("button", {
      name: /Does VayuSetu store my location or health information\?/i,
    });
    fireEvent.click(secondFaq);
    expect(
      screen.getByText(/exact GPS coordinates are not stored by default/i)
    ).toBeInTheDocument();
  });

  it("handles unsupported geolocation and short search queries gracefully", async () => {
    mockHealthSuccess();
    render(<App />);
    await screen.findByText(/API Health: Online \(v0\.1\.0\)/i);

    fireEvent.click(screen.getByRole("button", { name: /Use my location/i }));
    expect(screen.getByText(/Browser location unsupported/i)).toBeInTheDocument();

    const searchInput = screen.getByLabelText(/Search city or area/i);
    fireEvent.change(searchInput, { target: { value: "A" } });
    fireEvent.click(screen.getByRole("button", { name: "Search" }));
    expect(screen.getByText(/Enter at least 2 characters/i)).toBeInTheDocument();
  });

  it("opens and closes the About data modal with Escape key", async () => {
    mockHealthSuccess();
    render(<App />);
    await screen.findByText(/API Health: Online \(v0\.1\.0\)/i);

    const aboutButtons = screen.getAllByRole("button", { name: /About data/i });
    fireEvent.click(aboutButtons[0]);

    expect(
      screen.getByRole("dialog", { name: /About VayuSetu Data & Privacy/i })
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: "Escape" });
    expect(
      screen.queryByRole("dialog", { name: /About VayuSetu Data & Privacy/i })
    ).not.toBeInTheDocument();
  });
});
