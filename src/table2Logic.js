export function checkTable2Fields(sport, label, info) {
  const s = sport.trim();
  const l = label.trim();
  const i = info.trim();

  if (!s || !l || !i) {
    return { ok: false };
  }

  return {
    ok: true,
    row: { sport: s, label: l, info: i },
  };
}
