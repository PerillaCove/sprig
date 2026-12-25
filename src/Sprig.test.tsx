// @vitest-environment happy-dom
import { act } from "react";
import { createRoot } from "react-dom/client";
import { afterEach, expect, it, vi } from "vitest";
import Sprig from "./Sprig";

const host = document.createElement("div");
let root: ReturnType<typeof createRoot>;

afterEach(() => {
  act(() => root?.unmount());
  host.remove();
  vi.useRealTimers();
  vi.unstubAllGlobals();
  vi.restoreAllMocks();
});

it("finances both projects with the same savings and returns to the chosen harvest", async () => {
  vi.useFakeTimers();
  vi.spyOn(window, "matchMedia").mockReturnValue({
    matches: true,
  } as MediaQueryList);
  document.body.append(host);
  await visit();
  const press = (name: string) =>
    act(() => {
      const button = [...host.querySelectorAll("button")].find(
        (item) =>
          (item.getAttribute("aria-label") ?? item.textContent) === name,
      );
      if (!button) throw new Error(`Missing button: ${name}`);
      button.click();
    });
  press("Year 3");
  press("Flip the Sprig");
  const story = host.querySelector("dialog")!;
  const holding = () =>
    story.querySelector("output")!.textContent?.split(/\s*[→·]\s*/);
  expect(holding()).toEqual(["0.01sp", "You"]);
  expect(story.querySelector("a")?.href).toBe(
    "https://perillacove.com/writing/integrated-rotation/",
  );
  for (const expected of [
    ["You", "0.01sp", "Grower"],
    ["Grower", "0.01sp", "Craftsman"],
    ["0.01sp", "Craftsman"],
    ["Craftsman", "0.01sp", "Grower"],
    ["Grower", "0.01sp", "Railway builder"],
    ["0.01sp", "Railway builder"],
    ["Railway builder", "0.01sp", "Grower"],
    ["Grower", "0.01sp", "You"],
  ]) {
    act(() => {
      vi.advanceTimersToNextTimer();
    });
    expect(holding()).toEqual(expected);
  }
  press("Replay");
  expect(holding()).toEqual(["0.01sp", "You"]);
  act(() => {
    story.dispatchEvent(new Event("cancel", { cancelable: true }));
  });
  expect(host.querySelector("dialog")).toBeNull();
  expect(host.querySelector("output")!.textContent).toContain("100 pears");
});

async function visit() {
  vi.stubGlobal("IS_REACT_ACT_ENVIRONMENT", true);
  root = createRoot(host);
  await act(async () => root.render(<Sprig />));
}

it("keeps savings and supply fixed as the harvest changes in either direction", async () => {
  await visit();
  const select = (year: number) =>
    act(() =>
      [...host.querySelectorAll("button")]
        .find((button) => button.textContent === `Year ${year}`)!
        .click(),
    );
  const checkSavings = (pears: string, price: string) => {
    const output = host.querySelector("output")!;
    expect(output.textContent).toContain(pears);
    expect(output.textContent?.match(/[\d.]+sp/g)).toEqual(["0.01sp"]);
    const current = [...host.querySelectorAll("td[data-current]")];
    expect(current.map((cell) => cell.textContent)).toContain(price);
  };
  checkSavings("1 pear", "0.01sp");
  select(3);
  checkSavings("100 pears", "0.0001sp");
  select(2);
  checkSavings("10 pears", "0.001sp");
});
