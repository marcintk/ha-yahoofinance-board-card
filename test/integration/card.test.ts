import { describe, expect, it } from "vitest";
import "../../src/index.js";

const makeHass = (states = {}) => ({ states });
const makeState = (attrs = {}) => ({ attributes: attrs });

const config = {
  prefix: "sensor.yahoofinance_",
  pinned: [{ symbol: "dji", name: "DOW JONES" }],
  sorted: [{ symbol: "aapl", name: "Apple" }],
};

const aaplAttrs = {
  marketState: "REGULAR",
  regularMarketChangePercent: 2.5,
  fiftyDayAverageChangePercent: 5,
  twoHundredDayAverageChangePercent: -3,
  regularMarketPrice: 175.5,
  trailingPE: 30,
  regularMarketVolume: 50000000,
};

function makeCard() {
  return document.createElement("ha-yahoofinance-board-card");
}

describe("card as Home Assistant sees it", () => {
  it("registers the element and its picker entry", () => {
    expect(customElements.get("ha-yahoofinance-board-card")).toBeDefined();
    const entry = window.customCards?.find((c) => c.type === "ha-yahoofinance-board-card");
    expect(entry.name).toBe("Yahoo Finance Board Card");
  });

  it("offers a stub config that renders without an error", () => {
    const card = makeCard();
    card.setConfig(customElements.get("ha-yahoofinance-board-card").getStubConfig());
    card.hass = makeHass();
    expect(card.shadowRoot.innerHTML).not.toContain("error:");
  });

  it("renders nothing until it has both a config and hass", () => {
    const card = makeCard();
    card.hass = makeHass({ "sensor.yahoofinance_aapl": makeState(aaplAttrs) });
    expect(card.shadowRoot.innerHTML).toBe("");
  });

  it("renders the stock of a tracked sensor", () => {
    const card = makeCard();
    card.setConfig(config);
    card.hass = makeHass({ "sensor.yahoofinance_aapl": makeState(aaplAttrs) });
    expect(card.shadowRoot.textContent).toContain("Apple");
  });

  it("estimates its height in grid rows from the config", () => {
    const card = makeCard();
    card.setConfig({ height: "500px" });
    expect(card.getCardSize()).toBe(10);
  });

  it("can be attached and detached", () => {
    const card = makeCard();
    card.setConfig(config);
    document.body.append(card);
    card.remove();
    expect(card.isConnected).toBe(false);
  });
});
