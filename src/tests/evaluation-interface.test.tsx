// @vitest-environment jsdom
import { afterEach, beforeEach, expect, it, vi } from "vitest";
import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { MemoryRouter, Routes, Route } from "react-router-dom";
import { LanguageProvider } from "../i18n/LanguageProvider";
import { AppLayout } from "../layouts/AppLayout";
import { Analyzer } from "../pages/Analyzer";
import { About } from "../pages/About";
import fixtures from "../../evaluation/owner-regressions.json";
import { readFileSync } from "node:fs";
const css = readFileSync("src/styles/polish.css", "utf8");
beforeEach(() => {
  localStorage.clear();
  vi.stubGlobal("requestAnimationFrame", (fn: FrameRequestCallback) =>
    window.setTimeout(() => fn(performance.now()), 0),
  );
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: () => ({ matches: false }),
  });
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
  document
    .querySelectorAll("style[data-test-style]")
    .forEach((s) => s.remove());
});
function app(path = "/privacy") {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/privacy" element={<Analyzer mode="privacy" />} />
            <Route path="/scam" element={<Analyzer mode="scam" />} />
            <Route path="/about" element={<About />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </LanguageProvider>,
  );
}
async function run(id: string, mode = "privacy") {
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: fixtures.cases.find((c) => c.id === id)!.text },
  });
  fireEvent.click(
    screen.getByRole("button", {
      name: mode === "privacy" ? "Analyze policy" : "Analyze message",
    }),
  );
  await screen.findByRole("button", { name: "Edit input" });
}
it("shows zero-score informational observations with neutral CSS, investigating Sherpaw and exact bilingual dialogue", async () => {
  const { container } = app();
  const style = document.createElement("style");
  style.dataset.testStyle = "true";
  style.textContent = css;
  document.head.append(style);
  expect(style.sheet?.cssRules.length).toBeGreaterThan(0);
  await run("P6");
  const heading = await screen.findByRole("heading", {
    name: "No known indicators matched",
  });
  expect(
    container.querySelector(".case-overview")?.getAttribute("data-tone"),
  ).toBe("zero");
  expect(getComputedStyle(heading).color).toBe("rgb(64, 75, 77)");
  expect(
    getComputedStyle(container.querySelector(".case-score strong")!).color,
  ).toBe("rgb(89, 99, 99)");
  expect(
    container.querySelector(".sherpaw-compact")?.getAttribute("data-pose"),
  ).toBe("investigating");
  expect(
    screen.getByText("Not many clues this time. Stay alert, though!"),
  ).toBeTruthy();
  expect(container.querySelectorAll(".case-finding")).toHaveLength(2);
  const source = container.querySelector(".interactive-original")?.textContent;
  fireEvent.click(screen.getByRole("button", { name: "Bahasa Indonesia" }));
  expect(
    screen.getByRole("heading", { name: "Tidak ada indikator yang dikenali" }),
  ).toBeTruthy();
  expect(
    screen.getByText("Tidak banyak petunjuk kali ini. Tapi tetap waspada, ya!"),
  ).toBeTruthy();
  expect(container.querySelector(".interactive-original")?.textContent).toBe(
    source,
  );
  expect(container.querySelector(".case-score strong")?.textContent).toBe("0");
});
it("shows narrative evidence without a payment instruction and explains excluded base weight", async () => {
  const { container } = app("/scam");
  await run("S8", "scam");
  await screen.findByRole("heading", { name: "No known indicators matched" });
  expect(container.querySelector(".priority-action")?.textContent).toContain(
    "someone else's request",
  );
  fireEvent.click(container.querySelector("#finding-summary-S05")!);
  const narrative = container.querySelector("#finding-content-S05")!;
  expect(
    narrative.querySelector(".finding-guidance")?.textContent,
  ).not.toContain("Pause the payment");
  fireEvent.click(narrative.querySelector(".technical-details > summary")!);
  expect(narrative.querySelector(".technical-details")?.textContent).toContain(
    "24",
  );
  expect(narrative.querySelector(".technical-details")?.textContent).toContain(
    "Reported or educational context",
  );
});
it("makes partial language analysis explicit while retaining a non-zero low heading", async () => {
  app("/scam");
  fireEvent.change(screen.getByRole("textbox"), {
    target: { value: "xyzzy qwerty: verify account https://account.example/" },
  });
  fireEvent.click(screen.getByRole("button", { name: "Analyze message" }));
  await screen.findByRole("heading", { name: "Few indicators detected" });
  expect(screen.getByRole("note").textContent).toContain("Partial analysis");
  fireEvent.click(screen.getByRole("button", { name: "Bahasa Indonesia" }));
  expect(screen.getByRole("note").textContent).toContain("Analisis sebagian");
});
it("keeps the About article and four-item privacy summary localized", () => {
  const { container } = app("/about");
  expect(screen.getByRole("complementary").querySelectorAll("li")).toHaveLength(
    4,
  );
  expect(screen.getByText("No persistent message storage")).toBeTruthy();
  expect(
    screen.getByText(
      "An Acecoops project for UREEKA General Member Recruitment.",
    ),
  ).toBeTruthy();
  expect(container.querySelector(".about-layout > .about-body")).toBeTruthy();
  fireEvent.click(screen.getByRole("button", { name: "Bahasa Indonesia" }));
  expect(
    screen.getByRole("heading", { name: "Ringkasan privasi" }),
  ).toBeTruthy();
  expect(screen.getByText("Tanpa penyimpanan pesan permanen")).toBeTruthy();
});
