// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import type { MouseEvent } from "react";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
import { Home } from "../pages/Home";
import { Analyzer } from "../pages/Analyzer";
import { Methodology } from "../pages/Methodology";
import { LanguageProvider } from "../i18n/LanguageProvider";
import { translate } from "../i18n/translate";
import type { Locale } from "../i18n/messages";
import type { AnalysisMode } from "../types/analysis";
import { EXAMPLES } from "../data/examples";
import { analyze } from "../engines/analyze";
import {
  initialSessions,
  isStale,
  sessionReducer,
} from "../utils/analyzerSession";
import { startInvestigation } from "../utils/investigationNavigation";
import * as engine from "../engines/analyze";

beforeEach(() => {
  localStorage.clear();
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    value: vi.fn(() => ({ matches: false })),
  });
  Object.defineProperty(HTMLElement.prototype, "scrollIntoView", {
    configurable: true,
    value: vi.fn(),
  });
  vi.spyOn(window, "scrollTo").mockImplementation(() => {});
  vi.stubGlobal("requestAnimationFrame", (callback: FrameRequestCallback) =>
    window.setTimeout(() => callback(performance.now()), 0),
  );
});
afterEach(() => {
  cleanup();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});

const example = (mode: AnalysisMode) =>
  EXAMPLES.find((e) => e.id === (mode === "scam" ? "bank" : "excerpt"))!;
function app(mode: AnalysisMode, locale: Locale = "en") {
  if (locale === "id") localStorage.setItem("trustlens.locale", "id");
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[`/${mode}`]}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/scam" element={<Analyzer key="scam" mode="scam" />} />
            <Route
              path="/privacy"
              element={<Analyzer key="privacy" mode="privacy" />}
            />
            <Route path="/methodology" element={<Methodology />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </LanguageProvider>,
  );
}
const headerLink = (mode: AnalysisMode, locale: Locale) =>
  within(
    screen.getByRole("navigation", { name: translate(locale, "nav.main") }),
  ).getByRole("link", { name: translate(locale, `nav.${mode}`) });
const goHome = (locale: Locale) =>
  fireEvent.click(
    screen.getByRole("link", { name: translate(locale, "nav.home") }),
  );
async function analyzeExample(mode: AnalysisMode, locale: Locale) {
  fireEvent.change(screen.getByLabelText(translate(locale, "input.load")), {
    target: { value: example(mode).id },
  });
  fireEvent.click(
    screen.getByRole("button", {
      name: translate(
        locale,
        mode === "scam" ? "input.analyzeMessage" : "input.analyzePolicy",
      ),
    }),
  );
  await screen.findByRole("heading", {
    name: translate(locale, "analyzer.workspace"),
  });
}
const entries = (["scam", "privacy"] as const).flatMap((mode) =>
  (["primary", "secondary", "header"] as const).flatMap((entry) =>
    (["en", "id"] as const).map((locale) => ({ mode, entry, locale })),
  ),
);

describe("explicit fresh investigation entry from Home", () => {
  it.each(entries)(
    "starts $mode fresh through the $entry entry in $locale",
    async ({ mode, entry, locale }) => {
      const { container } = app(mode, locale);
      await analyzeExample(mode, locale);
      fireEvent.change(
        screen.getByLabelText(translate(locale, "filter.category")),
        { target: { value: mode === "scam" ? "credentials" : "collection" } },
      );
      fireEvent.click(container.querySelector(".finding-toggle")!);
      expect(container.querySelector(".case-finding.is-selected")).toBeTruthy();
      fireEvent.click(
        screen.getByRole("tab", { name: translate(locale, "tab.score") }),
      );
      goHome(locale);
      if (entry === "header") fireEvent.click(headerLink(mode, locale));
      else {
        const region = container.querySelector<HTMLElement>(
          entry === "primary" ? ".hero-actions" : ".home-tool-links",
        )!;
        fireEvent.click(
          region.querySelector<HTMLAnchorElement>(`a[href="/${mode}"]`)!,
        );
      }
      expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
        "",
      );
      expect(
        (
          screen.getByLabelText(
            translate(locale, "input.load"),
          ) as HTMLSelectElement
        ).value,
      ).toBe("");
      expect(container.querySelector(".completed-case")).toBeNull();
      expect(container.querySelector(".case-stale")).toBeNull();
      expect(screen.getByRole("alert").textContent).toBe("");
      expect(
        container.querySelector(".sherpaw")?.getAttribute("data-state"),
      ).toBe("empty");
      expect(
        container.querySelector(".sherpaw")?.getAttribute("data-pose"),
      ).toBe("sleepy");
      if (mode === "privacy")
        expect(
          (
            screen.getByRole("radio", {
              name: translate(locale, "input.full"),
            }) as HTMLInputElement
          ).checked,
        ).toBe(true);
      expect(document.documentElement.lang).toBe(locale);
      expect(localStorage.getItem("trustlens.locale")).toBe(
        locale === "id" ? "id" : null,
      );
      await analyzeExample(mode, locale);
      expect(
        screen
          .getByRole("tab", { name: translate(locale, "tab.evidence") })
          .getAttribute("aria-selected"),
      ).toBe("true");
      expect(
        (
          screen.getByLabelText(
            translate(locale, "filter.category"),
          ) as HTMLSelectElement
        ).value,
      ).toBe("all");
      expect(
        (
          screen.getByLabelText(
            translate(locale, "filter.severity"),
          ) as HTMLSelectElement
        ).value,
      ).toBe("all");
      expect(container.querySelector(".case-finding.is-selected")).toBeNull();
      expect(
        container.querySelector('.evidence-highlight[aria-pressed="true"]'),
      ).toBeNull();
      expect(
        container.querySelector('.finding-toggle[aria-expanded="true"]'),
      ).toBeNull();
    },
  );

  it.each(["scam", "privacy"] as const)(
    "resets %s without discarding the other analyzer",
    async (mode) => {
      const other = mode === "scam" ? "privacy" : "scam";
      const { container } = app(other);
      await analyzeExample(other, "en");
      const previousScore =
        container.querySelector(".case-score strong")?.textContent;
      fireEvent.click(headerLink(mode, "en"));
      await analyzeExample(mode, "en");
      goHome("en");
      fireEvent.click(headerLink(mode, "en"));
      expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
        "",
      );
      fireEvent.click(headerLink(other, "en"));
      expect(container.querySelector(".case-score strong")?.textContent).toBe(
        previousScore,
      );
      expect(
        container.querySelector(".interactive-original")?.textContent,
      ).toBe(example(other).text);
    },
  );

  it("clears a stale snapshot and a validation error on fresh Home entry", async () => {
    const { container } = app("scam");
    await analyzeExample("scam", "en");
    fireEvent.click(screen.getByRole("button", { name: "Edit input" }));
    fireEvent.change(screen.getByRole("textbox"), { target: { value: "" } });
    fireEvent.click(screen.getByRole("button", { name: "Analyze message" }));
    expect(screen.getByRole("alert").textContent).toContain("Paste text");
    expect(
      screen.getByRole("button", { name: "View previous analysis" }),
    ).toBeTruthy();
    goHome("en");
    fireEvent.click(headerLink("scam", "en"));
    expect(screen.getByRole("alert").textContent).toBe("");
    expect(container.querySelector(".completed-case")).toBeNull();
    expect(
      screen.queryByRole("button", { name: "View previous analysis" }),
    ).toBeNull();
    expect(
      container.querySelector(".sherpaw")?.getAttribute("data-state"),
    ).toBe("empty");
  });
});

describe("ordinary investigation interactions", () => {
  it.each(["en", "id"] as const)(
    "exposes only the selected hero explanation in %s",
    (locale) => {
      const { container } = app("scam", locale);
      goHome(locale);
      const note = container.querySelector<HTMLElement>("#hero-clue-copy")!;
      expect(
        container.querySelector(".interactive-specimen .specimen-fictional")
          ?.textContent,
      ).toBe(translate(locale, "home.fictional"));
      expect(container.querySelector(".hero-preview-note")).toBeNull();
      expect(container.querySelector(".specimen-sender small")).toBeNull();
      expect(within(note).getAllByRole("paragraph")).toHaveLength(1);
      expect(within(note).getByRole("paragraph").textContent).toBe(
        translate(locale, "home.default.body"),
      );
      for (const [phrase, clue, pose] of [
        ["suspended", "suspended", "suspicious"],
        ["verification code", "code", "alert"],
        ["immediately", "immediately", "suspicious"],
      ] as const) {
        fireEvent.click(screen.getByRole("button", { name: phrase }));
        expect(within(note).getAllByRole("paragraph")).toHaveLength(1);
        expect(within(note).getByRole("paragraph").textContent).toBe(
          translate(locale, `home.${clue}.body`),
        );
        expect(
          container.querySelector(".sherpaw-hero")?.getAttribute("data-pose"),
        ).toBe(pose);
      }
    },
  );
  it.each(["scam", "privacy"] as const)(
    "preserves %s through locale, editing, result and Methodology navigation",
    async (mode) => {
      const run = vi.spyOn(engine, "analyze");
      const { container } = app(mode);
      await analyzeExample(mode, "en");
      const originalScore =
        container.querySelector(".case-score strong")?.textContent;
      fireEvent.click(container.querySelector(".finding-toggle")!);
      fireEvent.click(screen.getByRole("tab", { name: "Score breakdown" }));
      fireEvent.click(screen.getByRole("button", { name: "Bahasa Indonesia" }));
      expect(
        screen
          .getByRole("tab", { name: "Rincian skor" })
          .getAttribute("aria-selected"),
      ).toBe("true");
      expect(container.querySelector(".case-score strong")?.textContent).toBe(
        originalScore,
      );
      fireEvent.click(screen.getByRole("tab", { name: "Bukti" }));
      expect(
        container.querySelector('.finding-toggle[aria-expanded="true"]'),
      ).toBeTruthy();
      expect(
        container.querySelector('.evidence-highlight[aria-pressed="true"]'),
      ).toBeTruthy();
      fireEvent.click(screen.getByRole("button", { name: "Ubah teks" }));
      expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
        example(mode).text,
      );
      fireEvent.click(
        screen.getByRole("button", { name: "Kembali ke analisis" }),
      );
      fireEvent.click(screen.getByRole("link", { name: "Metodologi kami" }));
      fireEvent.click(headerLink(mode, "id"));
      expect(container.querySelector(".case-score strong")?.textContent).toBe(
        originalScore,
      );
      expect(
        container.querySelector(".interactive-original")?.textContent,
      ).toBe(example(mode).text);
      expect(run).toHaveBeenCalledTimes(1);
    },
  );

  it.each(["scam", "privacy"] as const)(
    "renders the actual %s priority action under a localized heading",
    async (mode) => {
      const { container } = app(mode);
      await analyzeExample(mode, "en");
      const action = container.querySelector<HTMLElement>(".priority-action")!;
      expect(
        within(action).getByRole("heading", {
          level: 3,
          name: "Recommended first step",
        }),
      ).toBeTruthy();
      expect(action.querySelector("p")?.textContent).toBe(
        analyze(example(mode)).actions[0]?.text,
      );
      fireEvent.click(screen.getByRole("button", { name: "Bahasa Indonesia" }));
      expect(
        within(action).getByRole("heading", {
          level: 3,
          name: "Langkah awal yang disarankan",
        }),
      ).toBeTruthy();
      expect(action.querySelector("p")?.textContent?.length).toBeGreaterThan(
        30,
      );
    },
  );
});

describe("fresh entry state and link semantics", () => {
  it.each(["scam", "privacy"] as const)(
    "creates an initial %s session with a new revision and preserves its neighbor",
    (mode) => {
      let sessions = initialSessions();
      sessions = sessionReducer(sessions, {
        mode,
        type: "example",
        example: example(mode),
      });
      sessions = sessionReducer(sessions, {
        mode,
        type: "analyzed",
        result: analyze(example(mode)),
      });
      sessions = sessionReducer(sessions, {
        mode,
        type: "text",
        text: "Edited text",
      });
      const previous = sessions;
      const other = mode === "scam" ? "privacy" : "scam";
      expect(isStale(previous[mode])).toBe(true);
      sessions = sessionReducer(sessions, { mode, type: "start" });
      expect(sessions[mode]).toMatchObject({
        text: "",
        result: null,
        example: "",
        scope: "full",
        view: "editor",
        wasReset: false,
        revision: previous[mode].revision + 1,
      });
      expect(isStale(sessions[mode])).toBe(false);
      expect(sessions[other]).toBe(previous[other]);
    },
  );
  it.each([
    { ctrlKey: true },
    { metaKey: true },
    { shiftKey: true },
    { altKey: true },
    { button: 1 },
    { defaultPrevented: true },
  ])(
    "does not reset for a modified or cancelled link click: %j",
    (override) => {
      const dispatch = vi.fn();
      startInvestigation(
        {
          button: 0,
          defaultPrevented: false,
          ctrlKey: false,
          metaKey: false,
          shiftKey: false,
          altKey: false,
          ...override,
        } as MouseEvent<HTMLAnchorElement>,
        dispatch,
        "scam",
      );
      expect(dispatch).not.toHaveBeenCalled();
    },
  );
});
