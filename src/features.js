// Week 8 
export function filterByAllTags(items, tags) {
  if (!tags || tags.length === 0) return items // no ticks = no filter
  return items.filter((item) => tags.every((tag) => (item.tags ?? []).includes(tag)))
}