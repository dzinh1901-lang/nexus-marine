import { test } from "node:test";
import assert from "node:assert/strict";
import { home, wrap } from "./shell.mjs";
test("public showroom adapts Meridian hero and editorial routes without portal integration", () => {
 const html=wrap(home.title, home.html);
 assert.match(html, /href="\/models\/pilot-15">Discover 1551 Pilot/);
 assert.match(html, /href="#fleet-selection" aria-label="Explore the fleet"/);
 assert.match(html, /id="fleet-selection"/);
 assert.match(html, /href="\/catalogue">View the catalogue/);
 assert.doesNotMatch(html, /href="[^"]*\/portal|meridianyachtatelier\./i);
 const inner=wrap("Resources","<h1>Resources</h1>");
 assert.match(inner, /href="\/#enquiry">Bring us your operating brief/);
});
