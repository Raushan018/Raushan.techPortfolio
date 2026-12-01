import React from "react";
import ReactDOM from "react-dom";
import App from "./App";
import {act, Simulate} from "react-dom/test-utils";
import repositories from "./projectDirectory.json";

const originalFetch = global.fetch;
beforeEach(() => {
  global.fetch = jest.fn(() => new Promise(() => {}));
});
afterEach(() => {
  global.fetch = originalFetch;
});

Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: query => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(), // Deprecated
    removeListener: jest.fn(), // Deprecated
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn()
  })
});

it("renders without crashing", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  ReactDOM.unmountComponentAtNode(div);
});

it("shows the live visit count as text and counts once across rerenders", async () => {
  const div = document.createElement("div");
  global.fetch.mockResolvedValueOnce({
    ok: true,
    json: async () => ({count: 1234})
  });
  await act(async () => {
    ReactDOM.render(<App />, div);
  });
  expect(div.querySelector(".welcome-visit-number").textContent).toBe("1,234");
  expect(global.fetch).toHaveBeenCalledWith("/api/visits", {cache: "no-store"});
  act(() => {
    ReactDOM.render(<App />, div);
  });
  expect(global.fetch).toHaveBeenCalledTimes(1);
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});

it("does not invent a visit count when the service fails", async () => {
  const div = document.createElement("div");
  global.fetch.mockResolvedValueOnce({ok: false});
  await act(async () => {
    ReactDOM.render(<App />, div);
  });
  expect(div.querySelector(".welcome-counter-error").textContent).toBe(
    "Visit counter unavailable"
  );
  expect(div.querySelector(".welcome-visit-number")).toBeNull();
  act(() => {
    ReactDOM.unmountComponentAtNode(div);
  });
});

it("greets visitors on each mount, then reveals the portfolio and restores scrolling", () => {
  jest.useFakeTimers();
  const div = document.createElement("div");
  const previousOverflow = document.body.style.overflow;
  try {
    act(() => {
      ReactDOM.render(<App />, div);
    });
    expect(div.querySelector(".welcome-name").textContent).toBe(
      "RaushanKumar."
    );
    expect(div.querySelector(".welcome-screen")).not.toBeNull();
    expect(
      div.querySelector("#main-content").closest("[hidden]")
    ).not.toBeNull();
    expect(document.body.style.overflow).toBe("hidden");
    act(() => jest.advanceTimersByTime(3200));
    expect(div.querySelector(".welcome-screen")).toBeNull();
    expect(div.querySelector("#main-content").closest("[hidden]")).toBeNull();
    expect(document.body.style.overflow).toBe(previousOverflow);
    act(() => {
      ReactDOM.unmountComponentAtNode(div);
    });
    act(() => {
      ReactDOM.render(<App />, div);
    });
    expect(div.querySelector(".welcome-screen")).not.toBeNull();
    expect(div.querySelector(".welcome-footer button")).toBeNull();
    act(() => {
      window.dispatchEvent(new KeyboardEvent("keydown", {key: "Escape"}));
    });
    expect(div.querySelector(".welcome-screen")).toBeNull();
    expect(document.body.style.overflow).toBe(previousOverflow);
  } finally {
    act(() => {
      ReactDOM.unmountComponentAtNode(div);
    });
    jest.useRealTimers();
  }
});

it("searches the moving directory", () => {
  const div = document.createElement("div");
  ReactDOM.render(<App />, div);
  const directory = div.querySelector("#project-directory");
  const search = directory.querySelector("input");
  const searchFor = value =>
    act(() => Simulate.change(search, {target: {value}}));
  expect(
    directory.querySelectorAll(".directory-list:not([aria-hidden]) li")
  ).toHaveLength(repositories.length);
  expect(
    directory.querySelector('.directory-list[aria-hidden="true"] a').tabIndex
  ).toBe(-1);
  searchFor("  HOTEL_BOOKING ");
  expect(directory.querySelector("h3").textContent).toBe("StayEase");
  expect(directory.querySelectorAll("li")).toHaveLength(1);
  expect(
    directory
      .querySelector(".directory-window")
      .classList.contains("is-searching")
  ).toBe(true);
  searchFor("no-such-project-name");
  expect(directory.querySelectorAll("li")).toHaveLength(0);
  act(() => Simulate.click(directory.querySelector(".directory-empty button")));
  expect(
    directory.querySelectorAll(".directory-list:not([aria-hidden]) li")
  ).toHaveLength(repositories.length);
  ReactDOM.unmountComponentAtNode(div);
});

it("filters projects and restores all work", () => {
  const div = document.createElement("div");
  act(() => {
    ReactDOM.render(<App />, div);
  });
  const projectNames = () =>
    Array.from(div.querySelectorAll(".project-card h3")).map(
      heading => heading.textContent
    );
  const filter = label =>
    Array.from(div.querySelectorAll(".filter")).find(
      button => button.textContent === label
    );
  expect(projectNames()).toEqual([
    "PinPoint Connect",
    "CineSync",
    "TMDB 2.0",
    "Intelligent Elevator System"
  ]);
  act(() => Simulate.click(filter("Embedded & IoT")));
  expect(projectNames()).toEqual(["Intelligent Elevator System"]);
  expect(filter("Embedded & IoT").getAttribute("aria-pressed")).toBe("true");
  act(() => Simulate.click(filter("Full stack")));
  expect(projectNames()).toEqual(["PinPoint Connect", "CineSync", "TMDB 2.0"]);
  act(() => Simulate.click(filter("All work")));
  expect(projectNames()).toHaveLength(4);
  ReactDOM.unmountComponentAtNode(div);
});

it("closes the mobile menu after selecting a section and provides valid navigation targets", () => {
  const div = document.createElement("div");
  act(() => {
    ReactDOM.render(<App />, div);
  });
  const toggle = div.querySelector(".menu-toggle");
  act(() => Simulate.click(toggle));
  expect(toggle.getAttribute("aria-expanded")).toBe("true");
  const workLink = div.querySelector('nav a[href="#projects"]');
  act(() => Simulate.click(workLink));
  expect(toggle.getAttribute("aria-expanded")).toBe("false");
  div.querySelectorAll('a[href^="#"]').forEach(link => {
    expect(div.querySelector(link.getAttribute("href"))).not.toBeNull();
  });
  expect(div.querySelector("a[download]").getAttribute("href")).toBe(
    "/raushan-kumar-resume.pdf"
  );
  ReactDOM.unmountComponentAtNode(div);
});
