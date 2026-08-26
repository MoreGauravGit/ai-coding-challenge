import { createCacheKey } from "./cacheKeys";

type Logger = (message: string) => void;

interface CacheEntry<T> {
  data: T;
  cachedAt: number;
}

export interface CacheClientOptions {
  fetchImpl?: typeof fetch;
  logger?: Logger;
}

export class CacheClient {
  private readonly cache = new Map<string, CacheEntry<unknown>>();
  private readonly fetchImpl: typeof fetch;
  private readonly logger: Logger;

  constructor(options: CacheClientOptions = {}) {
    this.fetchImpl = options.fetchImpl ?? fetch;
    this.logger = options.logger ?? console.log;
  }

  async get<T>(url: string): Promise<T> {
    const key = createCacheKey(url);
    const cached = this.cache.get(key) as CacheEntry<T> | undefined;

    if (cached) {
      this.logger(
        `[cache hit] ${key} cachedAt=${new Date(cached.cachedAt).toISOString()}`,
      );

      return cached.data;
    }

    this.logger(`[cache miss] ${key}`);

    try {
      const response = await this.fetchImpl(url);

      if (!response.ok) {
        throw new Error(
          `GET request failed with status ${response.status}`,
        );
      }

      const data = (await response.json()) as T;

      this.cache.set(key, {
        data,
        cachedAt: Date.now(),
      });

      return data;
    } catch (error) {
      this.logger(`[network error] GET ${url}`);

      if (error instanceof Error) {
        throw new Error(
          `Unable to fetch ${url}: ${error.message}`,
        );
      }

      throw new Error(
        `Unable to fetch ${url}. Please try again.`,
      );
    }
  }

  async post<TResponse>(
    url: string,
    payload: unknown,
  ): Promise<TResponse> {
    const mutationTimestamp = new Date().toISOString();

    this.logger(
      `[mutation] POST ${url} timestamp=${mutationTimestamp}`,
    );

    try {
      const response = await this.fetchImpl(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      if (!response.ok) {
        throw new Error(
          `POST request failed with status ${response.status}`,
        );
      }

      const result = (await response.json()) as TResponse;

      this.invalidate(url);

      return result;
    } catch (error) {
      this.logger(`[network error] POST ${url}`);

      if (error instanceof Error) {
        throw new Error(
          `Unable to update ${url}: ${error.message}`,
        );
      }

      throw new Error(
        `Unable to update ${url}. Please try again.`,
      );
    }
  }

  invalidate(mutationUrl: string): void {
    const mutation = new URL(
      mutationUrl,
      "http://localhost",
    );

    const userId = mutation.searchParams.get("userId");

    for (const key of this.cache.keys()) {
      const cachedUrl = new URL(
        key,
        "http://localhost",
      );

      if (userId === null) {
        this.cache.delete(key);
        continue;
      }

      if (
        cachedUrl.searchParams.get("userId") === userId
      ) {
        this.cache.delete(key);
      }
    }
  }

  clear(): void {
    this.cache.clear();
  }
}