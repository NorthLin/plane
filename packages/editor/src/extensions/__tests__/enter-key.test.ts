/**
 * Copyright (c) 2023-present Plane Software, Inc. and contributors
 * SPDX-License-Identifier: AGPL-3.0-only
 * See the LICENSE file for details.
 */

import { describe, expect, it } from "vitest";
import { isIMECompositionEvent } from "../enter-key";

describe("isIMECompositionEvent", () => {
  it("recognizes a key event during composition", () => {
    expect(isIMECompositionEvent(new KeyboardEvent("keydown", { key: "Enter", isComposing: true }))).toBe(true);
  });

  it("recognizes the legacy IME Enter key code", () => {
    const event = new KeyboardEvent("keydown", { key: "Enter" });
    Object.defineProperty(event, "keyCode", { value: 229 });

    expect(isIMECompositionEvent(event)).toBe(true);
  });

  it("allows an ordinary Enter key event", () => {
    expect(isIMECompositionEvent(new KeyboardEvent("keydown", { key: "Enter" }))).toBe(false);
  });
});
