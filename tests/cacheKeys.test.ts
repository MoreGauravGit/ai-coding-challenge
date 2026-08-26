import { describe, expect, it } from "vitest";
import { createCacheKey } from "../src/cache/cacheKeys";

describe("createCacheKey", () => {
  it("keeps different user IDs as different cache keys", () => {
    const userOneKey = createCacheKey("/users?userId=101");
    const userTwoKey = createCacheKey("/users?userId=102");

    expect(userOneKey).not.toBe(userTwoKey);
  });

  it("includes query parameters in the cache key", () => {
    const pageOneKey = createCacheKey("/users?page=1");
    const pageTwoKey = createCacheKey("/users?page=2");

    expect(pageOneKey).not.toBe(pageTwoKey);
  });

  it("normalizes query parameter order", () => {
    const firstKey = createCacheKey(
      "/users?userId=101&page=1",
    );

    const secondKey = createCacheKey(
      "/users?page=1&userId=101",
    );

    expect(firstKey).toBe(secondKey);
  });

  it("returns the pathname when there are no query parameters", () => {
    expect(createCacheKey("/users")).toBe("/users");
  });

  it("works with absolute URLs", () => {
    expect(
      createCacheKey(
        "https://api.example.com/users?userId=101",
      ),
    ).toBe("/users?userId=101");
  });
});