import type { ContactRow } from '@/content/types';
import { CorrespondencePuff } from '../PuffEntrance';

/** Contact card — top-right corner. */
export function ContactCell({
  contact,
  onPuffPlay,
}: { contact: ContactRow[]; onPuffPlay: (trigger: HTMLButtonElement) => void }) {
  return (
    <section className="cell cell-contact" aria-label="Contact">
      <h2 className="kicker">§ CORRESPONDENCE</h2>
      <CorrespondencePuff onPlay={onPuffPlay} />
      <div className="contact-rows">
        {contact.map((r) => (
          <div key={r.lab} style={{ display: 'contents' }}>
            <div className="contact-lab">{r.lab}</div>
            <div className="contact-val">
              {r.href ? (
                <a
                  href={r.href}
                  target={r.href.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                >
                  {r.val}
                </a>
              ) : (
                r.val
              )}
            </div>
          </div>
        ))}
      </div>
      {/* The plain way in; tapping Puff twice still works. Opens the same
          "Want to play?" invitation, which hands focus back here on close. */}
      <div className="contact-actions">
        <button
          className="glass-pill contact-play"
          type="button"
          aria-haspopup="dialog"
          onClick={(event) => onPuffPlay(event.currentTarget)}
        >
          Play a game <span aria-hidden="true">↗</span>
        </button>
      </div>
    </section>
  );
}
