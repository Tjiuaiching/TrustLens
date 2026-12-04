// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  fireEvent,
  render,
  screen,
  within,
} from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { LanguageProvider } from "../i18n/LanguageProvider";
import { translate } from "../i18n/translate";
import { AppLayout } from "../layouts/AppLayout";
import { Home } from "../pages/Home";
import { Analyzer } from "../pages/Analyzer";
import { About } from "../pages/About";
import { Methodology } from "../pages/Methodology";
import { NotFound } from "../pages/NotFound";
import { SherpawMascot } from "../components/SherpawMascot";
import { EXAMPLES } from "../data/examples";
import { MASCOT } from "../utils/mascot";
import * as engine from "../engines/analyze";

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  document.documentElement.lang = "en";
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

function app(path = "/scam") {
  return render(
    <LanguageProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route element={<AppLayout />}>
            <Route path="/" element={<Home />} />
            <Route path="/scam" element={<Analyzer key="scam" mode="scam" />} />
            <Route
              path="/privacy"
              element={<Analyzer key="privacy" mode="privacy" />}
            />
            <Route path="/methodology" element={<Methodology />} />
            <Route path="/about" element={<About />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </MemoryRouter>
    </LanguageProvider>,
  );
}
const switchTo = (locale: "en" | "id") =>
  fireEvent.click(
    screen.getByRole("button", {
      name: locale === "en" ? "English" : "Bahasa Indonesia",
    }),
  );
const load = (id: string, locale: "en" | "id" = "en") =>
  fireEvent.change(screen.getByLabelText(translate(locale, "input.load")), {
    target: { value: id },
  });
async function run(
  id = "bank",
  locale: "en" | "id" = "en",
  mode: "scam" | "privacy" = "scam",
) {
  load(id, locale);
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

describe("interface language and persistence", () => {
  it("defaults to English, updates document language/title immediately and switches back", () => {
    app();
    expect(document.documentElement.lang).toBe("en");
    expect(document.title).toBe("TrustLens — Scam analyzer");
    expect(
      screen.getByRole("heading", { name: "Check a message." }),
    ).toBeTruthy();
    switchTo("id");
    expect(document.documentElement.lang).toBe("id");
    expect(document.title).toBe("TrustLens — Analisis pesan");
    expect(
      screen.getByRole("heading", { name: "Periksa sebuah pesan." }),
    ).toBeTruthy();
    switchTo("en");
    expect(document.documentElement.lang).toBe("en");
    expect(
      screen.getByRole("heading", { name: "Check a message." }),
    ).toBeTruthy();
  });
  it("persists only the language preference across a fresh app mount", () => {
    const writes = vi.spyOn(Storage.prototype, "setItem");
    const first = app();
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Do not persist this message or its evidence." },
    });
    switchTo("id");
    first.unmount();
    app();
    expect(document.documentElement.lang).toBe("id");
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("");
    expect(writes.mock.calls).toEqual([["trustlens.locale", "id"]]);
    expect(Object.keys(localStorage)).toEqual(["trustlens.locale"]);
    expect(sessionStorage.length).toBe(0);
  });
  it("uses English for an invalid stored preference", () => {
    localStorage.setItem("trustlens.locale", "unrecognized");
    app();
    expect(document.documentElement.lang).toBe("en");
  });
  it("remains usable when local storage is denied", () => {
    vi.spyOn(Storage.prototype, "getItem").mockImplementation(() => {
      throw new DOMException("Blocked");
    });
    vi.spyOn(Storage.prototype, "setItem").mockImplementation(() => {
      throw new DOMException("Blocked");
    });
    app();
    switchTo("id");
    expect(
      screen.getByRole("textbox", { name: "Pesan untuk dianalisis" }),
    ).toBeTruthy();
    switchTo("en");
    expect(
      screen.getByRole("textbox", { name: "Message to analyze" }),
    ).toBeTruthy();
  });
  it("preserves the draft, selected example and policy scope", () => {
    app("/privacy");
    load("excerpt");
    fireEvent.click(screen.getByRole("radio", { name: "Partial excerpt" }));
    const original = (screen.getByRole("textbox") as HTMLTextAreaElement).value;
    switchTo("id");
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
      original,
    );
    expect(
      (screen.getByLabelText("Muat contoh fiktif") as HTMLSelectElement).value,
    ).toBe("excerpt");
    expect(
      (
        screen.getByRole("radio", {
          name: "Kutipan sebagian",
        }) as HTMLInputElement
      ).checked,
    ).toBe(true);
    expect(
      screen.getByRole("option", { name: "Satu kutipan kebijakan (EN)" }),
    ).toBeTruthy();
    switchTo("en");
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
      original,
    );
  });
  it("translates an already-visible validation error without reanalysis", () => {
    const analyze = vi.spyOn(engine, "analyze");
    app();
    fireEvent.click(screen.getByRole("button", { name: "Analyze message" }));
    switchTo("id");
    expect(screen.getByRole("alert").textContent).toContain(
      "Tempel teks atau pilih contoh fiktif terlebih dahulu.",
    );
    expect(analyze).not.toHaveBeenCalled();
  });
});

describe("localized investigation workflow", () => {
  it("preserves score, selected evidence, offsets, open finding, filters and active tab without reanalysis", async () => {
    const analyze = vi.spyOn(engine, "analyze");
    const { container } = app();
    await run();
    const raw = analyze.mock.results[0]!.value;
    const snapshot = JSON.stringify(raw);
    fireEvent.change(screen.getByLabelText("Filter by category"), {
      target: { value: "credentials" },
    });
    fireEvent.click(container.querySelector("#finding-summary-S03")!);
    const ids = Array.from(
      container.querySelectorAll('.evidence-highlight[aria-pressed="true"]'),
    ).map((e) => e.getAttribute("data-finding-ids"));
    fireEvent.click(screen.getByRole("tab", { name: "Score breakdown" }));
    switchTo("id");
    expect(
      screen
        .getByRole("tab", { name: "Rincian skor" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(container.querySelector(".case-score strong")?.textContent).toBe(
      "100",
    );
    expect(
      container.querySelector(".sherpaw-compact")?.getAttribute("data-pose"),
    ).toBe("alert");
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      EXAMPLES[0]!.text,
    );
    fireEvent.click(screen.getByRole("tab", { name: "Bukti" }));
    expect(
      (screen.getByLabelText("Saring menurut kategori") as HTMLSelectElement)
        .value,
    ).toBe("credentials");
    expect(
      container
        .querySelector("#finding-summary-S03")
        ?.getAttribute("aria-expanded"),
    ).toBe("true");
    expect(
      screen.getByText("Permintaan informasi rahasia atau kode verifikasi"),
    ).toBeTruthy();
    expect(
      Array.from(
        container.querySelectorAll('.evidence-highlight[aria-pressed="true"]'),
      ).map((e) => e.getAttribute("data-finding-ids")),
    ).toEqual(ids);
    switchTo("en");
    expect(
      container
        .querySelector("#finding-summary-S03")
        ?.getAttribute("aria-expanded"),
    ).toBe("true");
    expect(analyze).toHaveBeenCalledTimes(1);
    expect(JSON.stringify(raw)).toBe(snapshot);
  });
  it("accepts English input and returns Indonesian explanations and actions", async () => {
    const analyze = vi.spyOn(engine, "analyze");
    const { container } = app();
    switchTo("id");
    await run("bank", "id");
    expect(
      screen.getByRole("heading", { name: "Indikasi risiko tinggi" }),
    ).toBeTruthy();
    expect(analyze.mock.results[0]?.value.language).toBe("en");
    fireEvent.click(container.querySelector("#finding-summary-S03")!);
    expect(
      screen.getByText(/Permintaan informasi rahasia bisa membahayakan akun/),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("tab", { name: "Langkah yang disarankan" }),
    );
    expect(
      within(screen.getByRole("tabpanel")).getByText(
        /^Jangan kirim kata sandi/,
      ),
    ).toBeTruthy();
  });
  it("accepts Indonesian input with English explanations", async () => {
    const analyze = vi.spyOn(engine, "analyze");
    const { container } = app();
    await run("job");
    expect(screen.getByRole("heading", { name: "High concern" })).toBeTruthy();
    expect(analyze.mock.results[0]?.value.language).toBe("id");
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      EXAMPLES.find((e) => e.id === "job")!.text,
    );
    fireEvent.click(container.querySelector("#finding-summary-S05")!);
    expect(screen.getByText(/^Paying before receiving a job/)).toBeTruthy();
  });
  it("keeps stale draft and analyzed snapshot separate through both locale changes", async () => {
    const analyze = vi.spyOn(engine, "analyze");
    const { container } = app();
    await run();
    fireEvent.click(screen.getByRole("button", { name: "Edit input" }));
    const draft =
      "Please review your account through the official app before responding.";
    fireEvent.change(screen.getByRole("textbox"), { target: { value: draft } });
    switchTo("id");
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
      draft,
    );
    expect(
      screen.getByText("Ada petunjuk baru! Yuk, kita periksa lagi."),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "Lihat analisis sebelumnya" }),
    );
    expect(
      screen.getByText(/Skor dan bukti ini menjelaskan versi sebelumnya/),
    ).toBeTruthy();
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      EXAMPLES[0]!.text,
    );
    switchTo("en");
    expect(
      screen.getByRole("button", { name: "Analyze edited text" }),
    ).toBeTruthy();
    expect(analyze).toHaveBeenCalledTimes(1);
    fireEvent.click(
      screen.getByRole("button", { name: "Analyze edited text" }),
    );
    await screen.findByRole("heading", { name: "No known indicators matched" });
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      draft,
    );
  });
  it("keeps coverage selected, localizes all statuses and preserves scope edits", async () => {
    const analyze = vi.spyOn(engine, "analyze");
    app("/privacy");
    await run("excerpt", "en", "privacy");
    fireEvent.click(screen.getByRole("tab", { name: "Disclosure coverage" }));
    switchTo("id");
    expect(
      screen
        .getByRole("tab", { name: "Cakupan pengungkapan" })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(screen.getByText("Masa atau kriteria penyimpanan")).toBeTruthy();
    expect(
      screen.getAllByText("Tidak terdeteksi dalam teks yang diberikan").length,
    ).toBeGreaterThan(0);
    expect(
      screen.getByText(/Topik yang tidak ditemukan tidak menambah poin/),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Ubah teks" }));
    fireEvent.click(screen.getByRole("radio", { name: "Kebijakan lengkap" }));
    switchTo("en");
    expect(
      (screen.getByRole("radio", { name: "Full policy" }) as HTMLInputElement)
        .checked,
    ).toBe(true);
    fireEvent.click(
      screen.getByRole("button", { name: "View previous analysis" }),
    );
    expect(
      screen.getByText(
        /This score and its evidence describe the previous version/,
      ),
    ).toBeTruthy();
    expect(analyze).toHaveBeenCalledTimes(1);
  });
  it("keeps exact original text and interactive shared evidence in Indonesian", async () => {
    const { container } = app();
    await run();
    switchTo("id");
    const highlight = Array.from(
      container.querySelectorAll<HTMLButtonElement>(".evidence-highlight"),
    ).find((e) => e.textContent === "Send your OTP")!;
    fireEvent.click(highlight);
    expect(screen.getByText("3 temuan menggunakan bukti ini")).toBeTruthy();
    expect(highlight.getAttribute("aria-pressed")).toBe("true");
    expect(highlight.getAttribute("aria-label")).toContain(
      "Telusuri bukti: Send your OTP",
    );
    expect(
      container.querySelectorAll(".case-finding.is-selected"),
    ).toHaveLength(3);
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      EXAMPLES[0]!.text,
    );
  });
});

describe("localized home and document pages", () => {
  it("keeps the curated message original while changing expressions and clue explanations", () => {
    const { container } = app("/");
    const message = container.querySelector(".specimen-message")!.textContent;
    expect(
      container.querySelector(".sherpaw-hero")?.getAttribute("data-pose"),
    ).toBe("investigating");
    fireEvent.click(screen.getByRole("button", { name: "suspended" }));
    expect(
      container.querySelector(".sherpaw-hero")?.getAttribute("data-pose"),
    ).toBe("suspicious");
    switchTo("id");
    expect(screen.getByText("Petunjuk Sherpaw")).toBeTruthy();
    expect(screen.getByText("Tekanan melalui ancaman")).toBeTruthy();
    expect(
      screen
        .getByRole("button", { name: "suspended" })
        .getAttribute("aria-pressed"),
    ).toBe("true");
    fireEvent.click(screen.getByRole("button", { name: "verification code" }));
    expect(
      container.querySelector(".sherpaw-hero")?.getAttribute("data-pose"),
    ).toBe("alert");
    fireEvent.click(screen.getByRole("button", { name: "immediately" }));
    expect(
      container.querySelector(".sherpaw-hero")?.getAttribute("data-pose"),
    ).toBe("suspicious");
    expect(container.querySelector(".specimen-message")?.textContent).toBe(
      message,
    );
    expect(container.querySelector(".case-score")).toBeNull();
  });
  it.each(["/methodology", "/about", "/missing"])(
    "translates the full %s route and its accessible navigation",
    (path) => {
      const { container } = app(path);
      const before = container.querySelector("h1")!.textContent;
      switchTo("id");
      expect(container.querySelector("h1")!.textContent).not.toBe(before);
      expect(
        screen.getByRole("navigation", { name: "Navigasi utama" }),
      ).toBeTruthy();
      expect(
        screen.getByRole("link", { name: "Tentang & privasi" }),
      ).toBeTruthy();
      expect(container.querySelector("main")!.textContent).not.toMatch(
        /No black box|Your decision|Return home|Category caps|Read the methodology/,
      );
    },
  );
  it("preserves route and draft through methodology navigation in the chosen language", () => {
    app();
    const draft = "Please review this original draft before responding.";
    fireEvent.change(screen.getByRole("textbox"), { target: { value: draft } });
    switchTo("id");
    fireEvent.click(screen.getByRole("link", { name: "Metodologi kami" }));
    expect(
      screen.getByRole("heading", {
        name: "Tanpa kotak hitam. Mari cermati bersama.",
      }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("link", { name: "Analisis pesan" }));
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
      draft,
    );
    expect(document.documentElement.lang).toBe("id");
  });
  it.each(Object.keys(MASCOT) as (keyof typeof MASCOT)[])(
    "renders Sherpaw’s %s dialogue in Indonesian",
    (state) => {
      localStorage.setItem("trustlens.locale", "id");
      const { container } = render(
        <LanguageProvider>
          <SherpawMascot state={state} />
        </LanguageProvider>,
      );
      expect(screen.getByText(translate("id", `mascot.${state}`))).toBeTruthy();
      expect(
        container.querySelector(".sherpaw")?.getAttribute("data-pose"),
      ).toBe(MASCOT[state].pose);
    },
  );
});
