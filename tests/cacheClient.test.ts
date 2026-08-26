import { describe, expect, it, vi } from "vitest";
import { CacheClient } from "../src/cache/cacheClient";

function createResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
    },
  });
}

describe("CacheClient", () => {
  it("fetches data on a cache miss", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([{ id: 1, name: "Alice" }]),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
    });

    const result = await client.get<{ id: number; name: string }[]>(
      "/users?userId=101",
    );

    expect(result).toEqual([
      { id: 1, name: "Alice" },
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns cached data on a cache hit", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([{ id: 1, name: "Alice" }]),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
    });

    const firstResult = await client.get("/users?userId=101");
    const secondResult = await client.get("/users?userId=101");

    expect(firstResult).toEqual(secondResult);
    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("does not share cached data between different users", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([{ id: 1, name: "Alice" }]),
      )
      .mockResolvedValueOnce(
        createResponse([{ id: 2, name: "Bob" }]),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
    });

    const userOneResult = await client.get(
      "/users?userId=101",
    );

    const userTwoResult = await client.get(
      "/users?userId=102",
    );

    expect(userOneResult).toEqual([
      { id: 1, name: "Alice" },
    ]);

    expect(userTwoResult).toEqual([
      { id: 2, name: "Bob" },
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("treats different query parameters as different cache entries", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([{ id: 1 }]),
      )
      .mockResolvedValueOnce(
        createResponse([{ id: 2 }]),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
    });

    await client.get("/users?userId=101&page=1");
    await client.get("/users?userId=101&page=2");

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("normalizes query parameter ordering", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([{ id: 1 }]),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
    });

    await client.get("/users?userId=101&page=1");
    await client.get("/users?page=1&userId=101");

    expect(fetchMock).toHaveBeenCalledTimes(1);
  });

  it("returns fresh data after a successful POST mutation", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([{ id: 1, name: "Old Name" }]),
      )
      .mockResolvedValueOnce(
        createResponse({ id: 1, name: "New Name" }),
      )
      .mockResolvedValueOnce(
        createResponse([{ id: 1, name: "New Name" }]),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
    });

    const beforeMutation = await client.get(
      "/users?userId=101",
    );

    expect(beforeMutation).toEqual([
      { id: 1, name: "Old Name" },
    ]);

    await client.post("/users/1?userId=101", {
      name: "New Name",
    });

    const afterMutation = await client.get(
      "/users?userId=101",
    );

    expect(afterMutation).toEqual([
      { id: 1, name: "New Name" },
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(3);
  });

  it("does not invalidate cached data when POST fails", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([{ id: 1, name: "Original" }]),
      )
      .mockResolvedValueOnce(
        createResponse({ error: "Update failed" }, 500),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
    });

    await client.get("/users?userId=101");

    await expect(
      client.post("/users/1?userId=101", {
        name: "Failed Update",
      }),
    ).rejects.toThrow("POST request failed");

    const result = await client.get(
      "/users?userId=101",
    );

    expect(result).toEqual([
      { id: 1, name: "Original" },
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("does not cache failed GET responses", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse({ error: "Server error" }, 500),
      )
      .mockResolvedValueOnce(
        createResponse([{ id: 1 }]),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
    });

    await expect(
      client.get("/users?userId=101"),
    ).rejects.toThrow(
      "GET request failed",
    );

    const result = await client.get(
      "/users?userId=101",
    );

    expect(result).toEqual([{ id: 1 }]);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("logs cache hits, misses, and mutation timestamps", async () => {
    const logs: string[] = [];

    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([{ id: 1 }]),
      )
      .mockResolvedValueOnce(
        createResponse({ id: 1 }),
      );

    const client = new CacheClient({
      fetchImpl: fetchMock,
      logger: (message) => logs.push(message),
    });

    await client.get("/users?userId=101");
    await client.get("/users?userId=101");

    await client.post("/users/1?userId=101", {
      name: "Updated",
    });

    expect(
      logs.some((log) => log.includes("[cache miss]")),
    ).toBe(true);

    expect(
      logs.some((log) => log.includes("[cache hit]")),
    ).toBe(true);

    expect(
      logs.some((log) => log.includes("[mutation]")),
    ).toBe(true);

    expect(
      logs.some((log) => log.includes("timestamp=")),
    ).toBe(true);
  });

  it("handles GET network errors without caching the result", async () => {
    const fetchMock = vi
      .fn()
      .mockRejectedValueOnce(
        new Error("Network unavailable"),
      )
      .mockResolvedValueOnce(
        createResponse([
          { id: 1, name: "Fresh Data" },
        ]),
      );

    const logs: string[] = [];

    const client = new CacheClient({
      fetchImpl: fetchMock,
      logger: (message) => logs.push(message),
    });

    await expect(
      client.get("/users?userId=101"),
    ).rejects.toThrow(
      "Unable to fetch /users?userId=101: Network unavailable",
    );

    expect(
      logs.some((log) =>
        log.includes("[network error] GET"),
      ),
    ).toBe(true);

    const result = await client.get(
      "/users?userId=101",
    );

    expect(result).toEqual([
      { id: 1, name: "Fresh Data" },
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it("handles POST network errors without invalidating the cache", async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce(
        createResponse([
          { id: 1, name: "Original" },
        ]),
      )
      .mockRejectedValueOnce(
        new Error("Network unavailable"),
      );

    const logs: string[] = [];

    const client = new CacheClient({
      fetchImpl: fetchMock,
      logger: (message) => logs.push(message),
    });

    await client.get("/users?userId=101");

    await expect(
      client.post("/users/1?userId=101", {
        name: "Updated",
      }),
    ).rejects.toThrow(
      "Unable to update /users/1?userId=101: Network unavailable",
    );

    expect(
      logs.some((log) =>
        log.includes("[network error] POST"),
      ),
    ).toBe(true);

    const result = await client.get(
      "/users?userId=101",
    );

    expect(result).toEqual([
      { id: 1, name: "Original" },
    ]);

    expect(fetchMock).toHaveBeenCalledTimes(2);
  });
});