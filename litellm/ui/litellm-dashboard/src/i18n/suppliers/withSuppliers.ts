import type english from "./en.json";

export function withSuppliers<T extends { shell: { nav: { items: object } } }>(messages: T, extra: typeof english) {
  const { shell } = messages;
  const { nav } = shell;
  return {
    ...messages,
    shell: { ...shell, nav: { ...nav, items: { ...nav.items, suppliers: extra.navigation } } },
    suppliers: extra.suppliers,
  };
}
