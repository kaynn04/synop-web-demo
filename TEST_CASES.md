# Synop Web Demo — Release Test Cases

Use this checklist after every Vercel deployment. Replace `<VERCEL_URL>` with the production URL and test in a private/incognito window so cached files do not hide deployment problems.

## Release gate

A release passes only when:

- `npm test` passes locally.
- `TEST_URL=<VERCEL_URL> npm run test:deployment` passes.
- Every Priority 0 and Priority 1 manual test below passes.
- The browser console contains no red errors during the core flow.
- The deployed URL works on both desktop and a real mobile browser.

The Vercel project should use the repository-root settings committed in `vercel.json`: Next.js framework, `npm install`, and `npm run build`. Do not override the output directory; Vercel manages the Next.js output automatically.

Record the result as `PASS`, `FAIL`, or `BLOCKED`. For failures, save a screenshot, browser name, device, URL, and exact reproduction steps.

## Environment matrix

Run the Priority 0 tests in all four environments. Run the full suite in at least Chrome desktop and one real phone.

- Chrome desktop, latest version
- Safari desktop, latest version
- Chrome on Android
- Safari on iPhone, if available

## Deployment and page health

### DEP-01 — Production URL opens (Priority 0)

1. Open `<VERCEL_URL>` in an incognito/private window.
2. Wait for the page to finish loading.

Expected: HTTPS is shown, the page loads without a security warning, and no blank page or error overlay appears.

### DEP-02 — Direct refresh works (Priority 0)

1. Open `<VERCEL_URL>`.
2. Hard refresh the page.

Expected: The same Synop page loads successfully and no 404 or server error appears.

### DEP-03 — Branding assets load (Priority 1)

1. Inspect the header, mobile navigation, lending return button, and browser tab icon.
2. Share the URL in a messaging draft that supports link previews.

Expected: No broken images appear. The Synop logo, app icons, favicon, and social preview image load correctly.

### DEP-04 — Registration links (Priority 0)

1. Click the registration link in the hero.
2. Return to the demo and click the registration button near the bottom.

Expected: Both open `https://forms.gle/bNZRBKM79u4YkWQQ7` in a new tab. The demo remains open and keeps its state.

## Core mobile demo

### DEMO-01 — Main navigation (Priority 0)

1. Click Home, Spaces, Lending, and Tools.
2. Return to Home after each screen.

Expected: Every tab opens the correct screen, its active state is visible, and no screen becomes blank or frozen.

### DEMO-02 — Quick Add menu (Priority 0)

1. Click the center `+` button.
2. Confirm Add Space, Add Container, Add Item, and Lend are displayed.
3. Close the menu with `×`, then reopen it.

Expected: The menu opens and closes reliably. Clicking outside it also closes it.

### DEMO-03 — Add a Space (Priority 0)

1. Open Quick Add and choose Add Space.
2. Enter `Test Room` and an optional description.
3. Submit the form.

Expected: A success message appears. Spaces opens and shows Test Room with zero items and zero containers.

### DEMO-04 — Add a Container (Priority 0)

1. Open Garage.
2. Confirm the five-tab navigation is gone.
3. Confirm only `+ Container` and `+ Add Item` appear in the bottom action bar.
4. Click `+ Container`, enter `Test Box`, keep Garage selected, and submit.

Expected: The container form opens from the replacement bottom bar. After submission, Test Box appears in the Garage grid.

### DEMO-05 — Add an Item (Priority 0)

1. While Garage is open, click `+ Add Item` in the bottom action bar.
2. Enter `Test Item`, choose Garage and Test Box, set quantity to 2, and submit.
3. Open Test Box.

Expected: Test Item appears in the container grid with quantity 2.

### DEMO-06 — Space and container navigation (Priority 0)

1. Open Garage.
2. Open Tool cabinet.
3. Use the back arrow once.
4. Use the back arrow again.

Expected: The first back action returns to Garage. The second returns to the Spaces list. The normal five-tab navigation returns only after leaving the Space detail screen.

### DEMO-07 — Space search and filters (Priority 1)

1. Open Garage.
2. Search for `Extension`.
3. Clear the search.
4. Click All, Containers, Items, and Lent.

Expected: Search narrows the grid and clearing restores it. Each filter displays only the matching entry type without errors.

### DEMO-08 — Create a lending record (Priority 0)

1. Open Quick Add and choose Lend, or click an available item in a Space.
2. Select an item, enter borrower `Demo Tester`, quantity 1, a future due date, and a note.
3. Confirm lending.

Expected: A success message appears. Lending opens and shows the new active loan with the correct borrower and due date.

### DEMO-09 — View and return a loan (Priority 0)

1. Open the lending record created in DEMO-08.
2. Verify item, borrower, quantity, lent date, due date, location, and note.
3. Click Mark as returned.

Expected: The loan disappears from active lending, a success message appears, and the item is available to lend again.

### DEMO-10 — Tools feedback (Priority 1)

1. Open Tools.
2. Click Outside Sessions, QR scanner, Barcode Scanner, Warranty Tracker, and Wishlist Savings.

Expected: Every card responds with a message explaining that the feature can be used in the full Synop mobile app. No click appears broken.

### DEMO-11 — Other limited controls (Priority 1)

Click each intentionally limited control: QR, voice input, settings, Space photo, Space options, container options, list/grid/sort controls, lending history, lending list/grid/sort, and lending options.

Expected: Each control displays a clear mobile-app availability message. No control silently does nothing.

### DEMO-12 — Appearance toggle (Priority 1)

1. On Home, switch to dark appearance.
2. Visit Spaces, Lending, and Tools.
3. Switch back to light appearance.

Expected: Text and controls remain readable in both modes and no section keeps the wrong colors.

### DEMO-13 — Reset behavior (Priority 1)

1. Add a temporary Space, item, and loan.
2. Refresh the browser.

Expected: Sample changes reset to the original demo data, as explained by the Safe demo mode notice.

## Responsive and usability checks

### UI-01 — Desktop layout (Priority 1)

Test at 1440 × 900 and 1920 × 1080.

Expected: The hero, explanatory content, and phone demo do not overlap. The phone remains usable and no horizontal scrollbar appears.

### UI-02 — Mobile layout (Priority 0)

Test at 360 × 800 and 390 × 844, then on a real phone.

Expected: Text does not clip, forms fit the screen, the device controls remain tappable, and bottom actions do not cover the last grid item.

### UI-03 — Keyboard access (Priority 1)

1. Reload the page.
2. Navigate using Tab and Shift+Tab.
3. Activate focused buttons with Enter or Space.
4. Open and close each form.

Expected: Focus is visible, focus order is logical, and every button or link can be activated without a mouse.

### UI-04 — Console and network errors (Priority 0)

1. Open browser developer tools.
2. Clear Console and Network logs.
3. Complete DEMO-01 through DEMO-09.

Expected: No red console errors occur. Required page, JavaScript, CSS, font, and image requests do not return 4xx or 5xx responses.

## Final release record

- Vercel URL:
- Deployment date:
- Tester:
- Desktop browser/result:
- Mobile browser/result:
- Automated local test result:
- Automated deployment test result:
- Priority 0 result:
- Priority 1 result:
- Known issues accepted for release:
- Final decision: PASS / FAIL
