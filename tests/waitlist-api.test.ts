import { beforeEach, describe, expect, it, vi } from "vitest";
import { NextRequest } from "next/server";

const { sqlMock } = vi.hoisted(() => {
  const sqlMock = vi.fn();
  return { sqlMock };
});

vi.mock("@neondatabase/serverless", () => ({
  neon: vi.fn(() => sqlMock),
}));

import { POST } from "@/app/api/waitlist/route";

function makeRequest(body: string) {
  return new NextRequest("http://localhost/api/waitlist", {
    method: "POST",
    headers: { "content-type": "application/json", "x-real-ip": "192.0.2.20" },
    body,
  });
}

describe("POST /api/waitlist", () => {
  beforeEach(() => {
    process.env.DATABASE_URL = "postgres://server-secret@example.neon.tech/app";
    process.env.WAITLIST_RATE_LIMIT_SECRET = "rate-secret";
    sqlMock.mockReset();
    sqlMock.mockImplementation(async (parts: TemplateStringsArray) => {
      const query = Array.from(parts).join(" ").toLowerCase();
      if (query.includes("consume_waitlist_rate_limit")) return [{ allowed: true }];
      if (query.includes("insert into public.waitlist_signups")) return [{ id: "signup-id" }];
      throw new Error("Unexpected query");
    });
  });

  it("does not report signup success when storage is not configured", async () => {
    delete process.env.DATABASE_URL;
    const response = await POST(makeRequest(JSON.stringify({ email: "builder@example.com" })));
    expect(response.status).toBe(503);
    expect(await response.json()).toMatchObject({ status: "unavailable" });
    expect(sqlMock).not.toHaveBeenCalled();
  });

  it("normalizes email and stores the idea with a persistent insert", async () => {
    const response = await POST(makeRequest(JSON.stringify({ email: " Builder@Example.COM ", robotIdea: "A home rover" })));
    expect(response.status).toBe(201);
    expect(await response.json()).toEqual({ status: "joined" });
    expect(sqlMock).toHaveBeenCalledTimes(2);
    expect(sqlMock.mock.calls[0][1]).toBe("89de12921fe8bf95c16d686a552aa4f05efa1db53f1204de478b508cfbde879f");
    expect(sqlMock.mock.calls[1][1]).toBe("builder@example.com");
    expect(sqlMock.mock.calls[1][2]).toBe("A home rover");
  });

  it("treats a unique email conflict as already joined without overwriting", async () => {
    sqlMock.mockImplementationOnce(async () => [{ allowed: true }]);
    sqlMock.mockImplementationOnce(async () => []);
    const response = await POST(makeRequest(JSON.stringify({ email: "builder@example.com", robotIdea: "A new idea" })));
    expect(response.status).toBe(200);
    expect(await response.json()).toEqual({ status: "already_joined" });
    expect(sqlMock).toHaveBeenCalledTimes(2);
    expect(Array.from(sqlMock.mock.calls[1][0]).join(" ").toLowerCase()).toContain("on conflict (email) do nothing");
  });

  it("surfaces a database failure without claiming success", async () => {
    sqlMock.mockImplementationOnce(async () => [{ allowed: true }]);
    sqlMock.mockRejectedValueOnce(new Error("private database error"));
    const response = await POST(makeRequest(JSON.stringify({ email: "builder@example.com" })));
    expect(response.status).toBe(500);
    const body = await response.json();
    expect(body).toMatchObject({ status: "error" });
    expect(JSON.stringify(body)).not.toContain("private database error");
  });

  it("does not insert when the rate limiter rejects a request", async () => {
    sqlMock.mockResolvedValueOnce([{ allowed: false }]);
    const response = await POST(makeRequest(JSON.stringify({ email: "builder@example.com" })));
    expect(response.status).toBe(429);
    expect(await response.json()).toMatchObject({ status: "error" });
    expect(sqlMock).toHaveBeenCalledTimes(1);
  });

  it("returns a service error when the rate limiter query fails", async () => {
    sqlMock.mockRejectedValueOnce(new Error("private limiter error"));
    const response = await POST(makeRequest(JSON.stringify({ email: "builder@example.com" })));
    expect(response.status).toBe(503);
    const body = await response.json();
    expect(JSON.stringify(body)).not.toContain("private limiter error");
    expect(sqlMock).toHaveBeenCalledTimes(1);
  });

  it("rejects oversized and spam-trap requests before database work", async () => {
    const large = await POST(makeRequest(JSON.stringify({ email: "builder@example.com", robotIdea: "x".repeat(9_000) })));
    expect(large.status).toBe(413);
    const trap = await POST(makeRequest(JSON.stringify({ email: "builder@example.com", website: "spam" })));
    expect(trap.status).toBe(400);
    expect(sqlMock).not.toHaveBeenCalled();
  });
});
