import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchAIObservationAvailable } from "./client";

function resposta(status: number, corpo: string): Response {
  return new Response(corpo, { status });
}

describe("fetchAIObservationAvailable", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("só liga quando o servidor responde aiObservation true", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => resposta(200, JSON.stringify({ aiObservation: true }))));
    expect(await fetchAIObservationAvailable()).toBe(true);
  });

  it("fica desligada com aiObservation false", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => resposta(200, JSON.stringify({ aiObservation: false }))));
    expect(await fetchAIObservationAvailable()).toBe(false);
  });

  it("fica desligada quando a rota não existe e o servidor devolve a página HTML", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => resposta(200, "<!doctype html><html></html>")));
    expect(await fetchAIObservationAvailable()).toBe(false);
  });

  it("fica desligada com erro HTTP ou de rede", async () => {
    vi.stubGlobal("fetch", vi.fn(async () => resposta(502, "{}")));
    expect(await fetchAIObservationAvailable()).toBe(false);
    vi.stubGlobal("fetch", vi.fn(async () => { throw new TypeError("rede"); }));
    expect(await fetchAIObservationAvailable()).toBe(false);
  });
});
