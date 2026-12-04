// @vitest-environment jsdom
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import {
  cleanup,
  act,
  fireEvent,
  render,
  screen,
  waitFor,
  within,
} from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";
import { AppLayout } from "../layouts/AppLayout";
import { Analyzer } from "../pages/Analyzer";
import { Home } from "../pages/Home";
import { Methodology } from "../pages/Methodology";
import { SherpawMascot } from "../components/SherpawMascot";
import { EXAMPLES } from "../data/examples";

let mobile = false;
beforeEach(() => {
  mobile = false;
  Object.defineProperty(window, "matchMedia", {
    configurable: true,
    writable: true,
    value: vi.fn((query: string) => ({
      matches: mobile
        ? query.replaceAll(" ", "").includes("max-width:900px")
        : query.replaceAll(" ", "").includes("min-width:901px"),
      media: query,
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      addListener: vi.fn(),
      removeListener: vi.fn(),
      dispatchEvent: vi.fn(),
    })),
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
  vi.useRealTimers();
  vi.restoreAllMocks();
  vi.unstubAllGlobals();
});
function app(path = "/scam") {
  return render(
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
        </Route>
      </Routes>
    </MemoryRouter>,
  );
}
function findingButton(name: RegExp) {
  return within(
    screen.getByRole("group", { name: "Analysis findings" }),
  ).getByRole("button", { name });
}
function load(id: string) {
  fireEvent.change(screen.getByLabelText("Load a fictional example"), {
    target: { value: id },
  });
}
async function analyzeMessage(id = "bank", expected = "High concern") {
  load(id);
  fireEvent.click(screen.getByRole("button", { name: "Analyze message" }));
  await screen.findByRole("heading", { name: expected });
}
const bank = EXAMPLES.find((e) => e.id === "bank")!;

describe("interactive educational homepage", () => {
  it("keeps both entry actions and explicitly labels the curated preview", () => {
    app("/");
    expect(
      screen
        .getByRole("link", { name: "Check a message" })
        .getAttribute("href"),
    ).toBe("/scam");
    expect(
      screen
        .getByRole("link", { name: "Review a privacy policy" })
        .getAttribute("href"),
    ).toBe("/privacy");
    expect(
      screen.getByText("Fictional educational example, not a live analysis."),
    ).toBeTruthy();
    expect(document.querySelector(".case-score")).toBeNull();
  });
  it("reveals explanations through selectable, keyboard-focusable phrases", () => {
    app("/");
    const phrase = screen.getByRole("button", {
      name: "suspended",
    });
    phrase.focus();
    expect(document.activeElement).toBe(phrase);
    fireEvent.click(phrase);
    expect(phrase.getAttribute("aria-pressed")).toBe("true");
    expect(
      screen.getByText(/Threatening account suspension can pressure/),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "immediately" }));
    expect(
      screen.getByText(/Urgency can discourage independent verification/),
    ).toBeTruthy();
    expect(phrase.getAttribute("aria-pressed")).toBe("false");
  });
});

describe("Sherpaw and initial input behavior", () => {
  it("starts sleepy, investigates input once, and resets consistently", () => {
    const { container } = app();
    expect(
      container.querySelector(".sherpaw-empty")?.getAttribute("data-pose"),
    ).toBe("sleepy");
    const field = screen.getByRole("textbox", { name: "Message to analyze" });
    expect(field.getAttribute("maxlength")).toBe("100000");
    fireEvent.change(field, {
      target: { value: "Please review your account." },
    });
    expect(
      container.querySelector(".sherpaw-empty")?.getAttribute("data-pose"),
    ).toBe("investigating");
    const image = container.querySelector(".sherpaw-empty img");
    fireEvent.change(field, {
      target: { value: "Please review your account. More text." },
    });
    expect(container.querySelector(".sherpaw-empty img")).toBe(image);
    fireEvent.click(screen.getByRole("button", { name: "Clear text" }));
    expect((field as HTMLTextAreaElement).value).toBe("");
    expect(screen.getByText("Ready for our next case?")).toBeTruthy();
  });
  it("validates empty input without producing a reassuring score", () => {
    app();
    fireEvent.click(screen.getByRole("button", { name: "Analyze message" }));
    expect(screen.getByRole("alert").textContent).toContain(
      "Paste text or load a fictional example first.",
    );
    expect(document.querySelector(".case-score")).toBeNull();
  });
  it("uses confused Sherpaw for a genuine short-context result", async () => {
    const { container } = app();
    fireEvent.change(screen.getByRole("textbox"), {
      target: { value: "Help!" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Analyze message" }));
    await screen.findByRole("heading", { name: "More context needed" });
    expect(
      container.querySelector(".sherpaw-empty")?.getAttribute("data-pose"),
    ).toBe("confused");
    expect(screen.getByText("No score has been assigned.")).toBeTruthy();
  });
  it("keeps guidance functional if both image formats fail", () => {
    const { container } = render(<SherpawMascot state="empty" />);
    const image = container.querySelector("img")!;
    expect(container.querySelector("source")?.getAttribute("srcset")).toContain(
      "sleepy-640.webp",
    );
    fireEvent.error(image);
    expect(container.querySelector("source")).toBeNull();
    expect(container.querySelector("img")?.getAttribute("src")).toBe(
      "/mascot/sleepy.png",
    );
    fireEvent.error(container.querySelector("img")!);
    expect(container.querySelector("img")).toBeNull();
    expect(screen.getByText("Wake me up when there's a mystery!")).toBeTruthy();
  });
});

describe("completed investigation workflow", () => {
  it("shows pending only while work is queued and prevents reset races", async () => {
    app();
    await analyzeMessage();
    fireEvent.click(screen.getByRole("button", { name: "Edit input" }));
    fireEvent.change(screen.getByRole("textbox"), {
      target: {
        value:
          "Please review your invoice through the official account dashboard.",
      },
    });
    fireEvent.click(
      screen.getByRole("button", { name: "View previous analysis" }),
    );
    vi.useFakeTimers();
    fireEvent.click(
      screen.getByRole("button", { name: "Analyze edited text" }),
    );
    expect(screen.getByText("Let's look for clues...")).toBeTruthy();
    expect(
      (screen.getByRole("button", { name: "Start fresh" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
    expect(
      (screen.getByRole("button", { name: "Edit input" }) as HTMLButtonElement)
        .disabled,
    ).toBe(true);
    await act(async () => {
      await vi.runOnlyPendingTimersAsync();
    });
    expect(
      screen.getByRole("heading", { name: "Few indicators detected" }),
    ).toBeTruthy();
    expect(
      (screen.getByRole("button", { name: "Start fresh" }) as HTMLButtonElement)
        .disabled,
    ).toBe(false);
    await act(async () => {
      await vi.runOnlyPendingTimersAsync();
    });
    vi.useRealTimers();
  });
  it("shows the real overview, a priority action and compact collapsed findings", async () => {
    const { container } = app();
    await analyzeMessage();
    const overview = screen.getByRole("region", { name: "High concern" });
    expect(within(overview).getByText(/^Do not send passwords/)).toBeTruthy();
    expect(container.querySelector(".case-score strong")?.textContent).toBe(
      "100",
    );
    expect(
      container.querySelector(".sherpaw-compact")?.getAttribute("data-pose"),
    ).toBe("alert");
    expect(screen.queryByRole("textbox")).toBeNull();
    expect(
      container.querySelectorAll('.finding-toggle[aria-expanded="true"]'),
    ).toHaveLength(0);
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      bank.text,
    );
  });
  it("selects a finding, reveals the original span, and keeps technical details optional", async () => {
    const { container } = app();
    await analyzeMessage();
    const finding = findingButton(/^Request for a secret or verification code/);
    fireEvent.click(finding);
    expect(finding.getAttribute("aria-expanded")).toBe("true");
    expect(
      container.querySelectorAll('.evidence-highlight[aria-pressed="true"]')
        .length,
    ).toBeGreaterThan(0);
    const reveal = screen.getByRole("button", {
      name: "View in original text",
    });
    fireEvent.click(reveal);
    await waitFor(() =>
      expect(
        (document.activeElement as HTMLElement).dataset.findingIds,
      ).toContain("S03"),
    );
    expect(
      within(
        screen.getByRole("region", {
          name: /^Request for a secret or verification code/,
        }),
      ).getByText("Rule details"),
    ).toBeTruthy();
  });
  it("selects all related findings from an overlapping original span", async () => {
    const { container } = app();
    await analyzeMessage();
    const highlight = Array.from(
      container.querySelectorAll<HTMLButtonElement>(".evidence-highlight"),
    ).find((e) => e.textContent === "Send your OTP")!;
    expect(highlight).toBeTruthy();
    fireEvent.click(highlight);
    expect(
      await screen.findByText("3 findings share this evidence"),
    ).toBeTruthy();
    expect(
      container.querySelectorAll(".case-finding.is-selected"),
    ).toHaveLength(3);
    expect(
      findingButton(/^Request for a secret or verification code/).getAttribute(
        "aria-expanded",
      ),
    ).toBe("true");
    fireEvent.click(
      within(
        container.querySelector<HTMLElement>(".related-findings")!,
      ).getByRole("button", {
        name: "Authority claim paired with a secret request",
      }),
    );
    expect(
      findingButton(
        /^Authority claim paired with a secret request/,
      ).getAttribute("aria-expanded"),
    ).toBe("true");
  });
  it("preserves filters and gives a useful empty-filter state", async () => {
    app();
    await analyzeMessage();
    fireEvent.change(screen.getByLabelText("Filter by category"), {
      target: { value: "credentials" },
    });
    expect(screen.getByText("Showing 1 of 9 observations")).toBeTruthy();
    fireEvent.change(screen.getByLabelText("Filter by severity"), {
      target: { value: "info" },
    });
    expect(
      screen.getByRole("heading", {
        name: "No observations match these filters.",
      }),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Clear filters" }));
    expect(screen.queryByText("Showing 9 of 9 observations")).toBeNull();
    expect(document.querySelectorAll(".case-finding")).toHaveLength(9);
  });
  it("clears incompatible filters when navigating from the original text", async () => {
    const { container } = app();
    await analyzeMessage();
    fireEvent.change(screen.getByLabelText("Filter by category"), {
      target: { value: "urgency" },
    });
    const highlight = Array.from(
      container.querySelectorAll<HTMLButtonElement>(".evidence-highlight"),
    ).find((e) => e.textContent === "Send your OTP")!;
    fireEvent.click(highlight);
    expect(
      (screen.getByLabelText("Filter by category") as HTMLSelectElement).value,
    ).toBe("all");
    expect(
      findingButton(/^Request for a secret or verification code/).getAttribute(
        "aria-expanded",
      ),
    ).toBe("true");
  });
  it("shows dynamic capped totals and keeps combined signals traceable", async () => {
    app();
    await analyzeMessage();
    fireEvent.click(screen.getByRole("tab", { name: "Score breakdown" }));
    const before = screen.getByText("Total before overall cap");
    expect(before.nextElementSibling?.textContent).toBe("129");
    const final = screen.getByText("Final risk indicator score");
    expect(final.nextElementSibling?.textContent).toBe("100");
    expect(screen.getByText(/included once in the total/)).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", {
        name: /Urgency paired with a secret request/,
      }),
    );
    expect(
      screen
        .getByRole("tab", { name: /Evidence/ })
        .getAttribute("aria-selected"),
    ).toBe("true");
    expect(
      findingButton(/^Urgency paired with a secret request/).getAttribute(
        "aria-expanded",
      ),
    ).toBe("true");
  });
  it("supports keyboard tab navigation with a single active tab stop", async () => {
    app();
    await analyzeMessage();
    const evidence = screen.getByRole("tab", { name: /Evidence/ });
    evidence.focus();
    fireEvent.keyDown(evidence, { key: "ArrowRight" });
    const score = screen.getByRole("tab", { name: "Score breakdown" });
    expect(score.getAttribute("aria-selected")).toBe("true");
    expect(document.activeElement).toBe(score);
    fireEvent.keyDown(score, { key: "End" });
    expect(
      screen
        .getByRole("tab", { name: "Recommended actions" })
        .getAttribute("tabindex"),
    ).toBe("0");
    fireEvent.keyDown(document.activeElement!, { key: "Home" });
    expect(evidence.getAttribute("aria-selected")).toBe("true");
  });
  it("preserves the previous snapshot and marks it stale after editing", async () => {
    const { container } = app();
    await analyzeMessage();
    fireEvent.click(screen.getByRole("button", { name: "Edit input" }));
    const field = screen.getByRole("textbox");
    expect((field as HTMLTextAreaElement).value).toBe(bank.text);
    const edited =
      "Please pay your monthly subscription through your usual account dashboard.";
    fireEvent.change(field, { target: { value: edited } });
    expect(
      screen.getByText("New clues! Let's take another look."),
    ).toBeTruthy();
    fireEvent.click(
      screen.getByRole("button", { name: "View previous analysis" }),
    );
    expect(
      screen.getByText(
        /This score and its evidence describe the previous version/,
      ),
    ).toBeTruthy();
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      bank.text,
    );
    expect(
      container.querySelector(".interactive-original")?.textContent,
    ).not.toBe(edited);
    fireEvent.click(
      screen.getByRole("button", { name: "Analyze edited text" }),
    );
    await screen.findByRole("heading", {
      name: "Few indicators detected",
    });
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      edited,
    );
    expect(container.querySelector(".case-score strong")?.textContent).toBe(
      "0",
    );
  });
  it("start fresh clears results, evidence, example and filters", async () => {
    const { container } = app();
    await analyzeMessage();
    fireEvent.change(screen.getByLabelText("Filter by category"), {
      target: { value: "credentials" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Start fresh" }));
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe("");
    expect(
      (screen.getByLabelText("Load a fictional example") as HTMLSelectElement)
        .value,
    ).toBe("");
    expect(container.querySelector(".completed-case")).toBeNull();
    expect(screen.getByText("Ready for our next case?")).toBeTruthy();
    await analyzeMessage();
    expect(
      (screen.getByLabelText("Filter by category") as HTMLSelectElement).value,
    ).toBe("all");
  });
  it("does not lose a draft when reviewing methodology and returning", () => {
    app();
    const text = "Please review this message with me before I respond.";
    fireEvent.change(screen.getByRole("textbox"), { target: { value: text } });
    fireEvent.click(screen.getByRole("link", { name: "Our methodology" }));
    expect(screen.getByRole("heading", { name: /No black box/ })).toBeTruthy();
    fireEvent.click(screen.getByRole("link", { name: "Scam analyzer" }));
    expect((screen.getByRole("textbox") as HTMLTextAreaElement).value).toBe(
      text,
    );
  });
  it("keeps a protective OTP warning at few indicators, never a safety claim", async () => {
    const { container } = app();
    await analyzeMessage("otp-warning", "Few indicators detected");
    expect(container.querySelector(".case-score strong")?.textContent).toBe(
      "0",
    );
    expect(
      container.querySelector(".sherpaw-compact")?.getAttribute("data-pose"),
    ).toBe("confident");
    expect(
      screen.getByText("Not many clues this time. Stay alert, though!"),
    ).toBeTruthy();
  });
  it("renders malicious-looking user content and URLs strictly as text", async () => {
    const { container } = app();
    const text =
      '<script>alert(1)</script><img src=x onerror="alert(2)"> Please send your OTP immediately. https://127.0.0.1/login';
    fireEvent.change(screen.getByRole("textbox"), { target: { value: text } });
    fireEvent.click(screen.getByRole("button", { name: "Analyze message" }));
    await screen.findByRole("button", { name: "Edit input" });
    const source = container.querySelector(".interactive-original")!;
    expect(source.textContent).toBe(text);
    expect(source.querySelectorAll("script,img,a")).toHaveLength(0);
  });
  it("supports more than 30,000 characters without changing the input limit", async () => {
    const { container } = app();
    const text = "Please review your invoice in the official app. ".repeat(700);
    expect(text.length).toBeGreaterThan(30000);
    fireEvent.change(screen.getByRole("textbox"), { target: { value: text } });
    fireEvent.click(screen.getByRole("button", { name: "Analyze message" }));
    await screen.findByRole("heading", {
      name: "Few indicators detected",
    });
    expect(container.querySelector(".interactive-original")?.textContent).toBe(
      text,
    );
  });
  it("uses explicit original-text navigation on a narrow screen", async () => {
    mobile = true;
    app();
    await analyzeMessage();
    expect(screen.getByRole("button", { name: "Show text" })).toBeTruthy();
    fireEvent.click(
      findingButton(/^Request for a secret or verification code/),
    );
    fireEvent.click(
      screen.getByRole("button", { name: "View in original text" }),
    );
    await waitFor(() =>
      expect(
        screen
          .getByRole("button", { name: "Hide text" })
          .getAttribute("aria-expanded"),
      ).toBe("true"),
    );
    fireEvent.click(screen.getByRole("button", { name: "Return to finding" }));
    await waitFor(() =>
      expect(findingButton(/^Request for a secret or verification code/)).toBe(
        document.activeElement,
      ),
    );
    expect(screen.getByRole("button", { name: "Show text" })).toBeTruthy();
  });
});

describe("privacy disclosure scope", () => {
  it("keeps excerpt coverage separate and marks scope edits stale", async () => {
    app("/privacy");
    load("excerpt");
    expect(
      (
        screen.getByRole("radio", {
          name: "Partial excerpt",
        }) as HTMLInputElement
      ).checked,
    ).toBe(true);
    fireEvent.click(screen.getByRole("button", { name: "Analyze policy" }));
    await screen.findByRole("heading", {
      name: "Few indicators detected",
    });
    fireEvent.click(screen.getByRole("tab", { name: "Disclosure coverage" }));
    expect(
      screen.getByText(/Topics not detected here may appear elsewhere/),
    ).toBeTruthy();
    expect(
      screen.getAllByText("Not detected in provided text").length,
    ).toBeGreaterThan(0);
    fireEvent.click(screen.getByRole("button", { name: "Edit input" }));
    fireEvent.click(screen.getByRole("radio", { name: "Full policy" }));
    expect(
      screen.getByText("New clues! Let's take another look."),
    ).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Analyze policy" }));
    await screen.findByRole("button", { name: "Edit input" });
    fireEvent.click(screen.getByRole("tab", { name: "Disclosure coverage" }));
    expect(
      screen.getByText(/A detected topic means related wording exists/),
    ).toBeTruthy();
  });
  it("distinguishes ordinary and protective observations from concerns", async () => {
    const { container } = app("/privacy");
    load("transparent");
    fireEvent.click(screen.getByRole("button", { name: "Analyze policy" }));
    await screen.findByRole("heading", {
      name: "Few indicators detected",
    });
    expect(container.querySelector(".case-score strong")?.textContent).toBe(
      "0",
    );
    expect(screen.getAllByText("Protective statement").length).toBeGreaterThan(
      0,
    );
    expect(screen.getAllByText("Disclosed practice").length).toBeGreaterThan(0);
    expect(container.querySelectorAll(".finding-points")).toHaveLength(0);
    fireEvent.click(screen.getByRole("button", { name: "Start fresh" }));
    expect(
      (screen.getByRole("radio", { name: "Full policy" }) as HTMLInputElement)
        .checked,
    ).toBe(true);
  });
});
