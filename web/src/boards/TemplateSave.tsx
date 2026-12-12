import { useState } from 'react';
import { api } from '../api';
import { Icon } from '../icons';
import { Check, Field, Input, Modal, Select, Spinner, Textarea, act, useLoad } from '../ui';
import type { BoardFull, TemplateItem, TemplateReview } from './types';
import { useT } from '../i18n';

const CATEGORIES: [string, string][] = [['vertrieb', 'Vertrieb'], ['service', 'Service'], ['projekte', 'Projekte'], ['marketing', 'Marketing'], ['agentur', 'Agentur'], ['sonstiges', 'Sonstiges']];

export function ReviewList({ review }: { review: TemplateReview }) {
  return (
    <ul className="bd-review">
      {review.checks.map((c, i) => (
        <li key={i} className={c.level}>
          <Icon name={c.level === 'ok' ? 'ok' : c.level === 'warn' ? 'flag' : 'fail'} size={15} />
          <span>{c.text}</span>
        </li>
      ))}
    </ul>
  );
}

/** Saves the board as a template – only its configuration, never data – for this sub-account or the Marktplatz (admins). */
export function TemplateSave({ board, admin, onClose, onDone }: { board: BoardFull; admin: boolean; onClose: () => void; onDone: (t: TemplateItem) => void }) {
  const tx = useT('boards');
  const { data, error, loading } = useLoad(() => api.get<{ review: TemplateReview; stripped: string[]; widgets: number }>(`/api/board-templates/check?board_id=${board.id}`), [board.id]);
  const [name, setName] = useState(board.name);
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('sonstiges');
  const [scope, setScope] = useState<'location' | 'marketplace'>('location');
  const [approve, setApprove] = useState(false);
  const [read, setRead] = useState(false);
  const market = scope === 'marketplace';
  const review = data?.review;
  const blocked = review?.verdict === 'fail' || (market && (!approve || (review?.verdict === 'warn' && !read)));
  return (
    <Modal
      title={tx('Als Vorlage speichern')}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {tx('Abbrechen')}
          </button>
          <button
            className="btn"
            disabled={!review || blocked || !name.trim()}
            onClick={async () => {
              const r = await act(() => api.post<TemplateItem>('/api/board-templates', { board_id: board.id, name, description, category, scope, ...(market ? { approve: true, accept_warnings: read } : {}) }), market ? tx('Im Marktplatz veröffentlicht') : tx('Vorlage gespeichert'));
              if (r) {
                onDone(r);
                onClose();
              }
            }}
          >
            {market ? tx('Veröffentlichen') : tx('Speichern')}
          </button>
        </>
      }
    >
      <p className="muted small">{tx('Eine Vorlage enthält nur die Anordnung und die Einstellungen der Widgets – keine Kontakte, Zahlen oder Zugangsdaten. Wer sie benutzt, sieht die Daten des eigenen Sub-Accounts.')}</p>
      <Field label={tx('Name')}>
        <Input value={name} onChange={setName} maxLength={80} />
      </Field>
      <Field label={tx('Beschreibung')}>
        <Textarea value={description} onChange={setDescription} maxLength={600} rows={3} placeholder={tx('Wofür ist das Board gut?')} />
      </Field>
      <Field label={tx('Kategorie')}>
        <Select value={category} onChange={setCategory} options={CATEGORIES.map(([v, l]) => [v, tx(l)] as [string, string])} />
      </Field>
      <div className="field">
        <span>{tx('Wer darf sie benutzen?')}</span>
        <div className="chips" role="radiogroup" aria-label={tx('Wer darf sie benutzen?')}>
          <button type="button" role="radio" aria-checked={!market} className={`chip${!market ? ' on' : ''}`} onClick={() => setScope('location')}>
            {tx('Nur dieser Sub-Account')}
          </button>
          <button type="button" role="radio" aria-checked={market} className={`chip${market ? ' on' : ''}`} onClick={() => setScope('marketplace')} disabled={!admin} title={admin ? '' : tx('Das dürfen nur Admins')}>
            {tx('Im Marktplatz veröffentlichen')}
          </button>
        </div>
      </div>
      <h4 className="bd-h4">{tx('Prüfung')}</h4>
      {loading && <Spinner />}
      {error && <p className="bd-error">{error}</p>}
      {review && <ReviewList review={review} />}
      {data && data.stripped.length > 0 && (
        <p className="muted small">
          {tx('Nicht mitgenommen (gehören zu diesem Sub-Account, wer die Vorlage nutzt wählt sie neu):')} {data.stripped.join(', ')}.
        </p>
      )}
      {market && review && (
        <div className="bd-consent">
          {review.verdict === 'warn' && <Check checked={read} onChange={setRead} label={tx('Ich habe die Hinweise gelesen.')} />}
          <Check checked={approve} onChange={setApprove} label={tx('Ich möchte diese Vorlage im Marktplatz veröffentlichen. Alle Sub-Accounts dieser Installation können sie dann installieren.')} />
        </div>
      )}
    </Modal>
  );
}
