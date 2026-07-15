import assert from "node:assert/strict";
import { readFile, stat } from "node:fs/promises";
import test from "node:test";

const projectRoot = new URL("../", import.meta.url);

async function render() {
  const workerUrl = new URL("../dist/server/index.js", import.meta.url);
  workerUrl.searchParams.set("test", `${process.pid}-${Date.now()}`);
  const { default: worker } = await import(workerUrl.href);

  return worker.fetch(
    new Request("https://synop.test/", { headers: { accept: "text/html" } }),
    { ASSETS: { fetch: async () => new Response("Not found", { status: 404 }) } },
    { waitUntil() {}, passThroughOnException() {} },
  );
}

test("server-renders the finished Synop demo", async () => {
  const response = await render();
  assert.equal(response.status, 200);
  assert.match(response.headers.get("content-type") ?? "", /^text\/html\b/i);

  const html = await response.text();
  assert.match(html, /<title>Synop — Find it\. Track it\. Bring it back\.<\/title>/i);
  assert.match(html, /Try Synop first/i);
  assert.match(html, /Then take it everywhere/i);
  assert.match(html, /Register as a closed tester/i);
  assert.match(html, /https:\/\/forms\.gle\/bNZRBKM79u4YkWQQ7/i);
  assert.doesNotMatch(html, /Your site is taking shape|Codex is working|react-loading-skeleton/i);
  assert.doesNotMatch(html, /Cannot read properties|Internal Server Error|Application error/i);
});
test("keeps the main interactive demo contracts in place", async () => {
  const source = await readFile(new URL("../app/MobileReplica.tsx", import.meta.url), "utf8");

  for (const label of [
    "Add Space",
    "Add Container",
    "Add Item",
    "Confirm Lending",
    "Mark as returned",
    "Wishlist Savings",
  ]) {
    assert.match(source, new RegExp(label, "i"), `Missing interactive control: ${label}`);
  }

  assert.match(source, /aria-label="Space actions"/);
  assert.match(source, /openModal\("container"\)/);
  assert.match(source, /openModal\("item"\)/);
  assert.match(source, /returnLoan/);
  assert.match(source, /full Synop mobile app/);
  assert.doesNotMatch(source, /Coming Soon/i);
});

test("includes the production branding assets", async () => {
  for (const relativePath of [
    "public/synop-logo.png",
    "public/synop-icon.png",
    "public/og-v2.png",
    "public/app-icons/tabs/home.png",
    "public/app-icons/actions/returned.png",
  ]) {
    const file = await stat(new URL(`../${relativePath}`, import.meta.url));
    assert.ok(file.isFile(), `${relativePath} must be a file`);
    assert.ok(file.size > 0, `${relativePath} must not be empty`);
  }
});
