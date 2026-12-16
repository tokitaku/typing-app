import { describe, expect, it } from "vitest";
import SessionPage from "@/app/session/page";

describe("session page", () => {
  it.each([
    { query: { mode: "review" }, expected: "review" },
    { query: { mode: "learn" }, expected: "learn" },
    { query: {}, expected: "learn" },
    { query: { mode: ["review", "learn"] }, expected: "learn" }
  ])("selects the session from async search parameters: $query", async ({ query, expected }) => {
    const page = await SessionPage({ searchParams: Promise.resolve(query) });

    expect(page.props).toMatchObject({ mode: expected });
    expect(page.key).toBe(expected);
  });
});
