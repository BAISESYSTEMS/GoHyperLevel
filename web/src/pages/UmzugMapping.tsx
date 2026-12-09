import { useState } from 'react';
import { Field, Input, Modal, Select } from '../ui';
import { FIELD_TYPE_LABELS, STD_FIELDS, targetLabel } from './umzug-format';
import { useT } from '../i18n';

/** Feldzuordnung des Umzugs: jedes Feld der Quelle → Kontaktfeld, eigenes Feld (vorhanden oder neu), Tag, Notiz oder überspringen. */

export interface SourceField {
  ref: string;
  label: string;
  type: string;
  std?: string;
  sample?: string[];
  options?: string[];
  group?: 'standard' | 'custom';
}
export interface CustomField {
  key: string;
  label: string;
  type: string;
}

const NEW = '__new__';

function NewFieldModal({ field, initial, onSave, onClose }: { field: SourceField; initial: { label: string; type: string }; onSave: (v: { label: string; type: string }) => void; onClose: () => void }) {
  const tx = useT('umzug');
  const [label, setLabel] = useState(initial.label);
  const [type, setType] = useState(initial.type);
  const ok = label.trim().length > 0;
  return (
    <Modal
      title={tx('Neues eigenes Feld anlegen')}
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {tx('Abbrechen')}
          </button>
          <button className="btn" disabled={!ok} onClick={() => onSave({ label: label.trim().replace(/:/g, ' ').slice(0, 100), type })} data-tour="um-newfield-save">
            {tx('Übernehmen')}
          </button>
        </>
      }
    >
      <p className="muted small">
        {tx('Das Feld „{label}“ aus der Quelle bekommt ein neues Kontaktfeld. Es wird beim Import angelegt – schon vorhandene Felder mit gleichem Namen werden wiederverwendet.', { label: field.label })}
      </p>
      <Field label={tx('Bezeichnung in HyperLevel')}>
        <Input value={label} onChange={setLabel} maxLength={100} autoFocus />
      </Field>
      <Field label={tx('Art des Feldes')}>
        <Select value={type} onChange={setType} options={FIELD_TYPE_LABELS.map(([k, l]) => [k, tx(l)] as [string, string])} />
      </Field>
    </Modal>
  );
}

export function UmzugMapping({ fields, mapping, custom, onChange, disabled }: { fields: SourceField[]; mapping: Record<string, string>; custom: CustomField[]; onChange: (m: Record<string, string>) => void; disabled?: boolean }) {
  const tx = useT('umzug');
  const [editing, setEditing] = useState<SourceField | null>(null);
  const set = (ref: string, v: string) => onChange({ ...mapping, [ref]: v });
  const newCount = Object.values(mapping).filter((t) => t.startsWith('new:')).length;
  const skipped = fields.filter((f) => !mapping[f.ref]).length;
  const samples = fields.some((f) => f.sample?.length);
  return (
    <div data-tour="um-mapping">
      <p className="muted small">
        {tx('{length} Felder in der Quelle · {newCount} werden als neue eigene Felder angelegt · {skipped} werden übersprungen. Ändere die Zuordnung, wo es nicht passt.', { length: fields.length, newCount, skipped })}
      </p>
      <div className="table-wrap">
        <table className="t um-map">
          <thead>
            <tr>
              <th>{tx('Feld in der Quelle')}</th>
              {samples && <th>{tx('Beispiele')}</th>}
              <th>{tx('Wird zu')}</th>
            </tr>
          </thead>
          <tbody>
            {fields.slice(0, 300).map((f) => {
              const cur = mapping[f.ref] ?? '';
              const isNew = cur.startsWith('new:');
              return (
                <tr key={f.ref}>
                  <td>
                    <strong>{f.label}</strong>
                    {f.group === 'standard' && <span className="muted small"> {tx('· Standardfeld')}</span>}
                  </td>
                  {samples && <td className="muted small um-sample">{(f.sample ?? []).slice(0, 3).join(' · ') || '–'}</td>}
                  <td className="um-target-cell">
                    <select
                      aria-label={tx('Zuordnung für {label}', { label: f.label })}
                      value={isNew ? cur : cur.startsWith('tag:') ? 'tag' : cur}
                      disabled={disabled}
                      onChange={(e) => {
                        if (e.target.value === NEW) setEditing(f);
                        else set(f.ref, e.target.value);
                      }}
                    >
                      <option value="">{tx('Überspringen')}</option>
                      <optgroup label={tx('Standardfelder')}>
                        {STD_FIELDS.map(([k, l]) => (
                          <option key={k} value={k}>
                            {tx(l)}
                          </option>
                        ))}
                      </optgroup>
                      {custom.length > 0 && (
                        <optgroup label={tx('Vorhandene eigene Felder')}>
                          {custom.map((c) => (
                            <option key={c.key} value={`custom:${c.key}`}>
                              {c.label}
                            </option>
                          ))}
                        </optgroup>
                      )}
                      <optgroup label={tx('Weitere')}>
                        <option value="tag">{tx('Als Tag übernehmen')}</option>
                        <option value="note">{tx('Als Notiz am Kontakt')}</option>
                        {isNew && <option value={cur}>{targetLabel(cur, custom)}</option>}
                        <option value={NEW}>{tx('Neues eigenes Feld anlegen …')}</option>
                      </optgroup>
                    </select>
                    {isNew && !disabled && (
                      <button className="btn small ghost" onClick={() => setEditing(f)}>
                        {tx('Bearbeiten')}
                      </button>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      {fields.length > 300 && <p className="muted small">{tx('Es werden die ersten 300 Felder angezeigt, die übrigen werden nicht übernommen.')}</p>}
      {editing && (
        <NewFieldModal
          field={editing}
          initial={(() => {
            const cur = mapping[editing.ref] ?? '';
            if (cur.startsWith('new:')) {
              const [, type, ...label] = cur.split(':');
              return { label: label.join(':'), type };
            }
            return { label: editing.label, type: editing.type };
          })()}
          onClose={() => setEditing(null)}
          onSave={(v) => {
            set(editing.ref, `new:${v.type}:${v.label}`);
            setEditing(null);
          }}
        />
      )}
    </div>
  );
}
