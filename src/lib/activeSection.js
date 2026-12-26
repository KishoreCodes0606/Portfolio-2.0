// The last section whose top has passed `line`; the final section wins at the bottom of the page.
export function pickActiveSection(ids, topOf, line, atBottom) {
  if (atBottom) return ids[ids.length - 1]
  return ids.reduce((current, id) => (topOf(id) <= line ? id : current), ids[0])
}
