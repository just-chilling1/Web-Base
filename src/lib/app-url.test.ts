import assert from "node:assert/strict";
import { describe, it } from "node:test";
import { collectAllowedAppHosts, originFromForwardedHeaders, appendFacebookSourceTag, buildFacebookPromoLink } from "./app-url";

describe("collectAllowedAppHosts", () => {
  it("always includes the production Web Base host and configured app URL", () => {
    const hosts = collectAllowedAppHosts({
      NEXT_PUBLIC_APP_URL: "https://nullpingmembersarea.com",
      VERCEL_URL: "preview-abc.vercel.app",
    });
    assert.equal(hosts.has("nullpingmembersarea.com"), true);
    assert.equal(hosts.has("www.nullpingmembersarea.com"), true);
    assert.equal(hosts.has("preview-abc.vercel.app"), true);
  });
});

describe("originFromForwardedHeaders", () => {
  const allowed = collectAllowedAppHosts({
    NEXT_PUBLIC_APP_URL: "https://nullpingmembersarea.com",
  });

  it("accepts the real production host", () => {
    assert.equal(
      originFromForwardedHeaders(
        {
          host: "nullpingmembersarea.com",
          forwardedHost: "nullpingmembersarea.com",
          forwardedProto: "https",
        },
        allowed
      ),
      "https://nullpingmembersarea.com"
    );
  });

  it("ignores a spoofed X-Forwarded-Host that is not on the allowlist", () => {
    assert.equal(
      originFromForwardedHeaders(
        {
          host: "nullpingmembersarea.com",
          forwardedHost: "evil.example",
          forwardedProto: "https",
        },
        allowed
      ),
      "https://nullpingmembersarea.com"
    );
  });

  it("returns null when every host header is hostile", () => {
    assert.equal(
      originFromForwardedHeaders(
        {
          host: "evil.example",
          forwardedHost: "phish.test",
          forwardedProto: "https",
        },
        allowed
      ),
      null
    );
  });
});

describe("appendFacebookSourceTag", () => {
  it("appends src=facebook to a clean URL", () => {
    assert.equal(
      appendFacebookSourceTag("https://nullpingmembersarea.com/m/my-page"),
      "https://nullpingmembersarea.com/m/my-page?src=facebook"
    );
  });

  it("appends with & when query params already exist", () => {
    assert.equal(
      appendFacebookSourceTag("https://nullpingmembersarea.com/m/my-page?pin=abc"),
      "https://nullpingmembersarea.com/m/my-page?pin=abc&src=facebook"
    );
  });

  it("does not duplicate an existing src=facebook tag", () => {
    const url = "https://nullpingmembersarea.com/m/my-page?src=facebook";
    assert.equal(appendFacebookSourceTag(url), url);
  });
});

describe("buildFacebookPromoLink", () => {
  it("builds a tracked money-page URL", () => {
    assert.equal(
      buildFacebookPromoLink("https://nullpingmembersarea.com", "my-page", "essam"),
      "https://nullpingmembersarea.com/essam/sites/my-page?src=facebook"
    );
  });
});
