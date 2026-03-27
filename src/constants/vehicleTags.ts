export const TAGS_EXCLUDED_FROM_DISPLAY = new Set(["vehicle", "vehicles"]);

export function filterTagsForDisplay(tags: string[]): string[] {
  return tags.filter((tag) => !TAGS_EXCLUDED_FROM_DISPLAY.has(tag.trim().toLowerCase()));
}
