import assert from "node:assert/strict";
import test from "node:test";

const suppliedUrl = process.env.TEST_URL;

if (!suppliedUrl) {
  throw new Error(
    "Set TEST_URL to your deployed Vercel URL. Example: TEST_URL=https://your-project.vercel.app npm run test:deployment",
  );
}

const deploymentUrl = new URL(suppliedUrl);
assert.equal(deploymentUrl.protocol, "https:", "The deployed site must use HTTPS");

async function fetchFromDeployment(pathname = "/") {
  const url = new URL(pathname, deploymentUrl);
  return fetch(url, {
    redirect: "follow",
    headers: { "user-agent": "Synop deployment smoke test" },
  });
}

test("Vercel serves the Synop page successfully", async () => {
  const response = await fetchFromDeployment();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /Synop — Find it\. Track it\. Bring it back\./i);
  assert.match(html, /Try Synop first/i);
  assert.match(html, /Register as a closed tester/i);
  assert.match(html, /https:\/\/forms\.gle\/bNZRBKM79u4YkWQQ7/i);
  assert.doesNotMatch(html, /Cannot read properties|Internal Server Error|Application error/i);
});

for (const assetPath of [
  "/synop-logo.png",
  "/synop-icon.png",
  "/og-v2.png",
  "/app-icons/tabs/home.png",
  "/app-icons/tabs/spaces.png",
  "/app-icons/tabs/lending.png",
  "/app-icons/tabs/tools.png",
  "/app-icons/actions/returned.png",
]) {
  test(`Vercel serves ${assetPath}`, async () => {
    const response = await fetchFromDeployment(assetPath);
    assert.equal(response.status, 200);
    assert.match(response.headers.get("content-type") ?? "", /^image\//i);
    assert.ok(Number(response.headers.get("content-length") ?? "1") > 0);
  });
}

