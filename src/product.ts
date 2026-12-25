// Product links and screenshots may be shared by both translations.
export function localized(value: string | Record<"zh" | "en", string>, lang: "zh" | "en") {
  return typeof value === "string" ? value : value[lang];
}
