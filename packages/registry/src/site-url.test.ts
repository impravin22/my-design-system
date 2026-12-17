import { describe, expect, it } from "vitest";
import { DEFAULT_SITE_URL, normaliseSiteUrl, resolveBasePath, resolveSiteUrl } from "./site-url";

describe("resolveSiteUrl", () => {
  it("defaults to the GitHub Pages address when neither variable is set", () => {
    expect(resolveSiteUrl({})).toBe("https://impravin22.github.io/my-design-system");
    expect(DEFAULT_SITE_URL).toBe("https://impravin22.github.io/my-design-system");
  });

  it.each(["", "   ", "\t"])("falls back to the default for the blank value %j", (value) => {
    expect(resolveSiteUrl({ REGISTRY_URL: value, NEXT_PUBLIC_SITE_URL: value })).toBe(DEFAULT_SITE_URL);
  });

  it("reads REGISTRY_URL on its own", () => {
    expect(resolveSiteUrl({ REGISTRY_URL: "https://docs.example.com/design" })).toBe(
      "https://docs.example.com/design",
    );
  });

  it("reads NEXT_PUBLIC_SITE_URL on its own", () => {
    expect(resolveSiteUrl({ NEXT_PUBLIC_SITE_URL: "https://docs.example.com" })).toBe("https://docs.example.com");
  });

  it("accepts both variables when they name the same URL", () => {
    expect(
      resolveSiteUrl({ REGISTRY_URL: "https://Docs.Example.com/x/", NEXT_PUBLIC_SITE_URL: "https://docs.example.com/x" }),
    ).toBe("https://docs.example.com/x");
  });

  it("refuses two different URLs, so the registry and the docs cannot disagree", () => {
    expect(() =>
      resolveSiteUrl({ REGISTRY_URL: "https://a.example.com", NEXT_PUBLIC_SITE_URL: "https://b.example.com" }),
    ).toThrow("differ");
  });

  it("validates a set variable instead of falling back", () => {
    expect(() => resolveSiteUrl({ REGISTRY_URL: "http://docs.example.com" })).toThrow("REGISTRY_URL must be");
  });
});

describe("normaliseSiteUrl", () => {
  it.each([
    ["https://impravin22.github.io/my-design-system", "https://impravin22.github.io/my-design-system"],
    ["  https://docs.example.com/design//  ", "https://docs.example.com/design"],
    ["https://Docs.EXAMPLE.com:443/Design", "https://docs.example.com/Design"],
    ["HTTPS://docs.example.com", "https://docs.example.com"],
    ["https://docs.example.com/a/../b", "https://docs.example.com/b"],
    ["https://docs.example.com:8443/v1.2_x~y-z", "https://docs.example.com:8443/v1.2_x~y-z"],
  ])("normalises %j to %j", (input, expected) => {
    expect(normaliseSiteUrl(input)).toBe(expected);
  });

  it.each([
    "http://docs.example.com",
    "javascript:alert(1)",
    "ftp://docs.example.com",
    "https:docs.example.com",
    "https:/docs.example.com/x",
    "//docs.example.com",
    "docs.example.com",
    "/my-design-system",
    "notaurl",
  ])("rejects %j as not an absolute https URL", (value) => {
    expect(() => normaliseSiteUrl(value)).toThrow("must be an absolute https URL");
  });

  it.each([
    "https://localhost:3000",
    "https://LOCALHOST",
    "https://localhost.",
    "https://app.localhost",
    "https://127.0.0.1",
    "https://127.1",
    "https://2130706433",
    "https://0x7f.0.0.1",
    "https://0.0.0.0",
    "https://192.168.1.5",
    "https://169.254.169.254",
    "https://[::1]",
    "https://printer.local",
    "https://intranet",
    "https://service.internal",
  ])("rejects the non-public host in %j", (value) => {
    expect(() => normaliseSiteUrl(value)).toThrow("must be a public origin");
  });

  it.each(["https://mylocalhost.dev/docs", "https://docs.example.com/localhost-guide", "https://docs.example.com/127.0.0.1"])(
    "rejects %j, which the localhost guard would fail after the build",
    (value) => {
      expect(() => normaliseSiteUrl(value)).toThrow("must be a public origin");
    },
  );

  it("rejects credentials so they never reach registry JSON", () => {
    expect(() => normaliseSiteUrl("https://user:pw@docs.example.com/x")).toThrow("must not contain credentials");
  });

  it.each(["https://docs.example.com/x?a=1", "https://docs.example.com/x#top", "https://docs.example.com/x?"])(
    "rejects the query or fragment in %j",
    (value) => {
      expect(() => normaliseSiteUrl(value)).toThrow("must not have a query or fragment");
    },
  );

  it.each([
    "https://docs.example.com//evil.example.net",
    "https://docs.example.com/a//b",
    "https://docs.example.com/My%20Docs",
    "https://docs.example.com/%2e%2e%2fx",
    "https://docs.example.com/<script>",
  ])("rejects the unsafe path in %j", (value) => {
    expect(() => normaliseSiteUrl(value)).toThrow("path may only hold");
  });

  it.each(["https://docs.example.com/x\n## injected", "https://docs.example.com/a b", "https://docs.\u0000example.com"])(
    "rejects whitespace or control characters in %j",
    (value) => {
      expect(() => normaliseSiteUrl(value)).toThrow("whitespace or control characters");
    },
  );

  it("names the variable in its errors", () => {
    expect(() => normaliseSiteUrl("http://x.example.com", "REGISTRY_URL")).toThrow(/^REGISTRY_URL must be/);
  });
});

describe("resolveBasePath", () => {
  it("is the repository path for the default GitHub Pages address", () => {
    expect(resolveBasePath({})).toBe("/my-design-system");
  });

  it("is empty for a site at a domain root", () => {
    expect(resolveBasePath({ NEXT_PUBLIC_SITE_URL: "https://docs.example.com/" })).toBe("");
  });

  it("keeps nested paths without a trailing slash", () => {
    expect(resolveBasePath({ REGISTRY_URL: "https://example.com/a/b/" })).toBe("/a/b");
  });

  it.each([
    {},
    { REGISTRY_URL: "https://docs.example.com/" },
    { NEXT_PUBLIC_SITE_URL: "https://Example.com:443/x/y//" },
  ])("always matches the Next.js basePath shape for %j", (env) => {
    expect(resolveBasePath(env)).toMatch(/^(\/[A-Za-z0-9._~-]+)*$/);
  });

  it("agrees with the site URL's path", () => {
    const env = { REGISTRY_URL: "https://docs.example.com/design/" };
    expect(resolveSiteUrl(env)).toBe(`https://docs.example.com${resolveBasePath(env)}`);
  });

  it("throws the same error as the site URL for an invalid value", () => {
    expect(() => resolveBasePath({ NEXT_PUBLIC_SITE_URL: "https://localhost" })).toThrow("must be a public origin");
  });
});
