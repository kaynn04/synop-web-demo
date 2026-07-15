import assert from "node:assert/strict";
import { access, readFile, stat } from "node:fs/promises";
import test from "node:test";

test("creates a deployable Next.js production build", async () => {
  await access(new URL("../.next/BUILD_ID", import.meta.url));
  await access(new URL("../.next/server/app/page.js", import.meta.url));
  const routes = JSON.parse(
    await readFile(new URL("../.next/routes-manifest.json", import.meta.url), "utf8"),
  );
  assert.ok(routes, "Next.js routes manifest should be generated");
});

test("keeps the finished Synop landing-page content", async () => {
  const source = await readFile(new URL("../app/DemoApp.tsx", import.meta.url), "utf8");
  assert.match(source, /Try Synop first/i);
  assert.match(source, /Then take it everywhere/i);
  assert.match(source, /Register as a closed tester/i);
  assert.match(source, /https:\/\/forms\.gle\/bNZRBKM79u4YkWQQ7/i);
  assert.doesNotMatch(source, /Your site is taking shape|Codex is working|react-loading-skeleton/i);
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
