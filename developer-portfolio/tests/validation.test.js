import { test } from "node:test";
import assert from "node:assert/strict";
import {
  validateContactForm,
  normalizeContactValues,
} from "../src/utils/validation.js";
test("empty fields fail", () =>
  assert.equal(Object.keys(validateContactForm({})).length, 4));
test("valid contact passes", () =>
  assert.deepEqual(
    validateContactForm({
      name: "Jane Doe",
      email: "jane@example.com",
      subject: "Project",
      message: "A useful message for the portfolio owner.",
    }),
    {},
  ));
test("invalid email rejected", () =>
  assert.ok(
    validateContactForm({
      name: "Jane",
      email: "invalid",
      subject: "Project",
      message: "A valid length message",
    }).email,
  ));
test("normalization trims values", () =>
  assert.equal(normalizeContactValues({ name: " Jane " }).name, "Jane"));
