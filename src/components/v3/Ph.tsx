/** «[التاريخ]» → a striped «needs confirming» chip inside the text (text in [square brackets] still needs confirming
 *  by the client, so nothing is quietly published as fact). */
export function Ph({ t }: { t: unknown }) {
  const s = typeof t === 'string' ? t : '';
  if (!s) return null;
  return <>{s.split(/(\[[^\]]+\])/).map((p, i) => (p.startsWith('[') ? <span key={i} className="ph-inline">{p}</span> : p))}</>;
}
