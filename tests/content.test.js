import test from "node:test";
import assert from "node:assert/strict";
import { navLinks, profile, projects } from "../src/data/portfolio.js";

test("navigation and project identifiers are unique", () => {
  for (const items of [navLinks, projects]) {
    assert.equal(new Set(items.map(item => item.id)).size, items.length);
  }
});

test("profile and project links are usable HTTPS addresses", () => {
  const links = projects.flatMap(item => [item.repo, item.demo]).filter(Boolean);
  assert.ok(links.includes(profile.github + "/portfolio"));
  for (const link of [profile.github, profile.linkedin, ...links]) {
    assert.equal(new URL(link).protocol, "https:");
    assert.doesNotMatch(link, /[\s[\]]|placeholder|example\.com/i);
  }
});

test("private demos have no public source buttons", () => {
  for (const item of projects.filter(item => item.status === "Private demo")) {
    assert.ok(!item.repo);
  }
});
