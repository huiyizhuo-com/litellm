import { describe, expect, it } from "vitest";

import i18n from "./i18n";
import en from "./en";
import baseEnglish from "./locales/en.json";
import baseChinese from "./locales/zh-CN.json";
import chinese from "./zh-CN";

type Messages = { readonly [key: string]: string | Messages };

const isGroup = (value: unknown): value is Messages =>
  typeof value === "object" && value !== null && !Array.isArray(value);

const leaves = (node: Messages, prefix: string): ReadonlyArray<readonly [string, unknown]> =>
  Object.entries(node).flatMap(([key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key;
    return isGroup(value) ? leaves(value, path) : [[path, value] as const];
  });

const pluralCounterpart = (key: string): string | null => {
  if (key.endsWith("_one")) return `${key.slice(0, -"_one".length)}_other`;
  if (key.endsWith("_other")) return `${key.slice(0, -"_other".length)}_one`;
  return null;
};

const entries = leaves(en, "");
const keys = new Set(entries.map(([key]) => key));

describe("Supplier translations", () => {
  it.each([
    [baseEnglish, en],
    [baseChinese, chinese],
  ])("keeps every base translation when adding supplier labels", (base, combined) => {
    const merged = new Map(leaves(combined, ""));
    expect(leaves(base, "").filter(([key, text]) => merged.get(key) !== text)).toEqual([]);
  });
});

describe("English messages", () => {
  it("has a non-empty string at every leaf", () => {
    expect(entries.length).toBeGreaterThan(0);
    expect(entries.filter(([, value]) => typeof value !== "string" || value === "").map(([key]) => key)).toEqual([]);
  });

  it("only uses placeholders named like identifiers, with an optional lowercase format", () => {
    expect(entries.some(([, value]) => String(value).includes("{{"))).toBe(true);
    const malformed = entries.filter(([, value]) => {
      const text = String(value);
      const wellFormed = text.match(/\{\{[A-Za-z_][A-Za-z0-9_]*(?:, [a-z]+)?\}\}/g)?.length ?? 0;
      return text.split("{{").length - 1 !== wellFormed || text.split("}}").length - 1 !== wellFormed;
    });
    expect(malformed.map(([key]) => key)).toEqual([]);
  });

  it("pairs every _one key with an _other key and back", () => {
    expect([...keys].some((key) => pluralCounterpart(key) !== null)).toBe(true);
    const unpaired = [...keys].filter((key) => {
      const counterpart = pluralCounterpart(key);
      return counterpart !== null && !keys.has(counterpart);
    });
    expect(unpaired).toEqual([]);
  });

  it("resolves the supplier menu and ledger next to the standard navigation", () => {
    expect(i18n.t("shell.nav.items.home")).toBe(en.shell.nav.items.home);
    expect(i18n.t("shell.nav.items.suppliers")).toBe("Suppliers");
    expect(i18n.t("suppliers.selectEntry", { id: 17 })).toBe("Select ledger entry 17");
  });

  it("is what the i18n instance resolves keys from", () => {
    expect(i18n.t("workflows.drawer.eventCount", { count: 2 })).toBe("2 events");
  });
});
