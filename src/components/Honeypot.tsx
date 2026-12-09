/** The hidden trap field of the contact forms: people never see or reach it, bots fill it in. It has no visible text
 *  (Dec 7 review: a «Fax» label with no number read like a missing field), only a name. */
export default function Honeypot({ name }: { name: string }) {
  return <div className="book__hp" aria-hidden="true"><input name={name} tabIndex={-1} autoComplete="off" aria-hidden="true" /></div>;
}
