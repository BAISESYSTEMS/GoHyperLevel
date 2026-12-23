import { useState } from 'react';
import { Icon } from '../icons';
import { api, dt } from '../api';
import { Badge, Check, Empty, Field, Input, Link, Modal, PageHead, Select, Spinner, Tabs, Textarea, act, confirmAsk, useLoad } from '../ui';
import { Callout, Item, Panel, StatusBadge, lessonOptions } from './CreatorKit';
import { AssignmentsTab, ReviewsTab } from './QuizReviews';
import { CertificatesTab } from './Certificates';
import { MoreFields } from '../areas/fields';
import { useT } from '../i18n';

/**
 * Quiz & Zertifikate: quizzes and assignments as lesson types of a course (auto-graded, with attempts and a lock for the next
 * lesson), the review queue for short answers and hand-ins, and certificates (template, issue, verify page, PDF).
 * Docs: docs/quizzes-certificates.md.
 */

type Q = { id?: string; kind: 'single' | 'multiple' | 'truefalse' | 'short'; text: string; points: number; explanation: string; options: { id?: string; text: string; correct: boolean }[]; accepted: string; review: 'auto' | 'manual'; correct_value: boolean };

const KINDS: [string, string][] = [
  ['single', 'Eine richtige Antwort'],
  ['multiple', 'Mehrere richtige Antworten'],
  ['truefalse', 'Wahr oder falsch'],
  ['short', 'Kurzantwort (Text)'],
];
const SHOW: [string, string][] = [
  ['after_pass', 'Nach dem Bestehen'],
  ['always', 'Nach jedem Versuch'],
  ['never', 'Nie'],
];

const blankQuestion = (): Q => ({ kind: 'single', text: '', points: 1, explanation: '', options: [{ text: '', correct: true }, { text: '', correct: false }], accepted: '', review: 'auto', correct_value: true });
const fromServer = (q: any): Q => ({
  id: q.id,
  kind: q.kind,
  text: q.text,
  points: q.points,
  explanation: q.explanation ?? '',
  options: q.kind === 'truefalse' || q.kind === 'short' ? [{ text: '', correct: true }, { text: '', correct: false }] : q.options.map((o: any) => ({ id: o.id, text: o.text, correct: !!o.correct })),
  accepted: (q.accepted ?? []).join('\n'),
  review: q.review ?? 'auto',
  correct_value: q.kind === 'truefalse' ? !!q.options.find((o: any) => o.id === 'true')?.correct : true,
});
const toServer = (q: Q) => ({
  ...(q.id ? { id: q.id } : {}),
  kind: q.kind,
  text: q.text,
  points: q.points,
  explanation: q.explanation,
  ...(q.kind === 'truefalse' ? { correct_value: q.correct_value } : {}),
  ...(q.kind === 'short' ? { accepted: q.accepted.split('\n').map((x) => x.trim()).filter(Boolean), review: q.review } : {}),
  ...(q.kind === 'single' || q.kind === 'multiple' ? { options: q.options.filter((o) => o.text.trim()) } : {}),
});

function QuestionEditor({ q, i, n, set, move, remove }: { q: Q; i: number; n: number; set: (p: Partial<Q>) => void; move: (d: -1 | 1) => void; remove: () => void }) {
  const t = useT('quizzes');
  const setOpt = (k: number, p: Partial<Q['options'][number]>) => set({ options: q.options.map((o, j) => (j === k ? { ...o, ...p } : q.kind === 'single' && p.correct ? { ...o, correct: false } : o)) });
  return (
    <div className="cr-fold open" style={{ padding: 14, marginBottom: 12 }} data-tour={i === 0 ? 'quiz-question' : undefined}>
      <div className="cr-line" style={{ justifyContent: 'space-between', marginBottom: 8 }}>
        <strong>{t('Frage')} {i + 1}</strong>
        <span className="actions">
          <button className="btn small secondary" disabled={i === 0} onClick={() => move(-1)} aria-label={t('Nach oben')}>
            ↑
          </button>
          <button className="btn small secondary" disabled={i === n - 1} onClick={() => move(1)} aria-label={t('Nach unten')}>
            ↓
          </button>
          <button className="btn small ghost danger-text" onClick={remove}>
            {t('Entfernen')}
          </button>
        </span>
      </div>
      <Field label={t('Art')}>
        <Select value={q.kind} onChange={(v) => set({ kind: v as Q['kind'] })} options={KINDS.map(([v, l]) => [v, t(l)] as [string, string])} />
      </Field>
      <Field label={t('Frage *')}>
        <Textarea value={q.text} onChange={(v) => set({ text: v })} rows={2} maxLength={1000} />
      </Field>
      {(q.kind === 'single' || q.kind === 'multiple') && (
        <div className="cr-lines" style={{ marginBottom: 10 }}>
          {q.options.map((o, k) => (
            <div className="cr-line" key={k}>
              <label className="check" title={t('Richtige Antwort')}>
                <input type={q.kind === 'single' ? 'radio' : 'checkbox'} name={`q${i}`} checked={o.correct} onChange={(e) => setOpt(k, { correct: e.target.checked })} aria-label={t('Antwort {v0} ist richtig', { v0: k + 1 })} />
              </label>
              <Input value={o.text} className="grow" onChange={(v) => setOpt(k, { text: v })} placeholder={t('Antwort {v0}', { v0: k + 1 })} maxLength={300} />
              {q.options.length > 2 && (
                <button className="btn small ghost" aria-label={t('Antwort entfernen')} onClick={() => set({ options: q.options.filter((_, j) => j !== k) })}>
                  ✕
                </button>
              )}
            </div>
          ))}
          {q.options.length < 10 && (
            <button className="btn small secondary" style={{ alignSelf: 'flex-start' }} onClick={() => set({ options: [...q.options, { text: '', correct: false }] })}>
              {t('+ Antwort')}
            </button>
          )}
        </div>
      )}
      {q.kind === 'truefalse' && (
        <Field label={t('Die Aussage ist …')}>
          <Select value={q.correct_value ? 'true' : 'false'} onChange={(v) => set({ correct_value: v === 'true' })} options={[['true', 'wahr'], ['false', 'falsch']]} />
        </Field>
      )}
      {q.kind === 'short' && (
        <>
          <Field label={t('Richtige Antworten (eine pro Zeile)')} hint={t('Groß-/Kleinschreibung, Satzzeichen am Ende und Leerzeichen spielen keine Rolle. Leer = du prüfst jede Antwort von Hand.')}>
            <Textarea value={q.accepted} onChange={(v) => set({ accepted: v })} rows={3} />
          </Field>
          <Check checked={q.review === 'manual' || !q.accepted.trim()} onChange={(v) => set({ review: v ? 'manual' : 'auto' })} label={t('Immer von Hand prüfen')} />
        </>
      )}
      <MoreFields id="quiz-question" label={t('Punkte & Erklärung')} values={[Number(q.points) !== 1, q.explanation]}>
        <Field label={t('Punkte')}>
          <Input type="number" min={1} max={100} value={q.points} onChange={(v) => set({ points: Math.max(1, Number(v) || 1) })} />
        </Field>
        <Field label={t('Erklärung (wird nach dem Versuch gezeigt)')}>
          <Input value={q.explanation} onChange={(v) => set({ explanation: v })} maxLength={1000} />
        </Field>
      </MoreFields>
    </div>
  );
}

function QuizDialog({ quiz, onClose, onSaved }: { quiz?: any; onClose: () => void; onSaved: () => void }) {
  const t = useT('quizzes');
  const courses = useLoad(() => api.get<any[]>('/api/courses'), []);
  const [courseId, setCourseId] = useState(quiz?.course_id ?? '');
  const course = useLoad(() => (courseId ? api.get(`/api/courses/${courseId}`) : Promise.resolve(null)), [courseId]);
  const [lessonId, setLessonId] = useState(quiz?.lesson_id ?? '');
  const [title, setTitle] = useState(quiz?.title ?? '');
  const [intro, setIntro] = useState(quiz?.intro ?? '');
  const [pass, setPass] = useState(String(quiz?.pass_percent ?? 70));
  const [attempts, setAttempts] = useState(String(quiz?.max_attempts ?? 0));
  const [gate, setGate] = useState(quiz ? !!quiz.gate : true);
  const [shuffle, setShuffle] = useState(!!quiz?.shuffle);
  const [show, setShow] = useState(quiz?.show_answers ?? 'after_pass');
  const [questions, setQuestions] = useState<Q[]>(quiz ? quiz.questions.map(fromServer) : [blankQuestion()]);
  const upd = (i: number, p: Partial<Q>) => setQuestions(questions.map((q, j) => (j === i ? { ...q, ...p } : q)));
  const move = (i: number, d: -1 | 1) => {
    const next = [...questions];
    [next[i], next[i + d]] = [next[i + d], next[i]];
    setQuestions(next);
  };
  const problem = !quiz && !lessonId ? t('Bitte Kurs und Lektion wählen.') : !questions.length ? t('Mindestens eine Frage.') : questions.some((q) => !q.text.trim()) ? t('Jede Frage braucht einen Text.') : '';
  const save = async () => {
    const body = { title, intro, pass_percent: Number(pass), max_attempts: Number(attempts) || 0, gate, shuffle, show_answers: show, questions: questions.map(toServer), ...(quiz ? {} : { course_id: courseId, lesson_id: lessonId }) };
    const r = await act(() => (quiz ? api.put(`/api/quizzes/${quiz.id}`, body) : api.post('/api/quizzes', body)), t('Quiz gespeichert'));
    if (r) {
      onSaved();
      onClose();
    }
  };
  return (
    <Modal
      title={quiz ? t('Quiz: {title}', { title: String(quiz.title) }) : t('Neues Quiz')}
      wide
      onClose={onClose}
      footer={
        <>
          <button className="btn secondary" onClick={onClose}>
            {t('Abbrechen')}
          </button>
          <button className="btn" disabled={!!problem} title={problem} onClick={save} data-tour="quiz-save">
            {t('Speichern')}
          </button>
        </>
      }
    >
      {!quiz && (
        <div className="cr-form-row">
          <Field label={t('Kurs *')}>
            <Select value={courseId} onChange={(v) => (setCourseId(v), setLessonId(''))} options={(courses.data ?? []).map((c) => [c.id, c.title] as [string, string])} placeholder={t('Kurs wählen …')} />
          </Field>
          <Field label={t('Lektion *')} hint={t('Das Quiz ersetzt den Inhalt dieser Lektion. Lege die Lektion vorher im Kurs an.')}>
            <Select value={lessonId} onChange={(v) => (setLessonId(v), !title && setTitle(lessonOptions(course.data?.modules).find((l) => l[0] === v)?.[1].split(' › ')[1] ?? ''))} options={lessonOptions(course.data?.modules)} placeholder={courseId ? t('Lektion wählen …') : t('Erst Kurs wählen')} />
          </Field>
        </div>
      )}
      <Field label={t('Titel')}>
        <Input value={title} onChange={setTitle} maxLength={160} placeholder={t('Wissenstest zu Modul 1')} />
      </Field>
      {/* Einfach-Modus: the good defaults (70 %, unlimited attempts, solutions after passing, next lesson locked) behind one toggle */}
      <MoreFields id="quiz-settings" label={t('Einleitung & Regeln')} values={[intro, pass !== '70', attempts !== '0', show !== 'after_pass', !gate, shuffle]}>
        <Field label={t('Einleitung (optional)')}>
          <Textarea value={intro} onChange={setIntro} rows={2} maxLength={3000} />
        </Field>
        <div className="cr-form-row" data-tour="quiz-settings">
          <Field label={t('Bestanden ab (%)')}>
            <Input type="number" min={1} max={100} value={pass} onChange={setPass} />
          </Field>
          <Field label={t('Versuche (0 = unbegrenzt)')}>
            <Input type="number" min={0} max={50} value={attempts} onChange={setAttempts} />
          </Field>
          <Field label={t('Lösungen zeigen')}>
            <Select value={show} onChange={setShow} options={SHOW.map(([v, l]) => [v, t(l)] as [string, string])} />
          </Field>
        </div>
        <Check checked={gate} onChange={setGate} label={t('Die nächste Lektion bleibt gesperrt, bis das Quiz bestanden ist')} />
        <Check checked={shuffle} onChange={setShuffle} label={t('Fragen und Antworten mischen')} />
      </MoreFields>
      <h4 style={{ margin: '16px 0 10px' }}>{t('Fragen ({length})', { length: questions.length })}</h4>
      {questions.map((q, i) => (
        <QuestionEditor key={q.id ?? i} q={q} i={i} n={questions.length} set={(p) => upd(i, p)} move={(d) => move(i, d)} remove={() => setQuestions(questions.filter((_, j) => j !== i))} />
      ))}
      <button className="btn secondary" onClick={() => setQuestions([...questions, blankQuestion()])} disabled={questions.length >= 100} data-tour="quiz-add-question">
        {t('+ Frage')}
      </button>
    </Modal>
  );
}

function AttemptsDialog({ quiz, onClose }: { quiz: any; onClose: () => void }) {
  const t = useT('quizzes');
  const { data, reload } = useLoad(() => api.get<any[]>(`/api/quizzes/${quiz.id}/attempts`), [quiz.id]);
  const reset = async (a: any) => {
    if (!confirmAsk(t('Alle Versuche von {name} zurücksetzen? Die Person kann das Quiz dann neu beginnen.', { name: String(a.contact.name) }))) return;
    if (await act(() => api.post(`/api/quizzes/${quiz.id}/reset`, { contact_id: a.contact.id }), t('Versuche zurückgesetzt'))) reload();
  };
  return (
    <Modal title={t('Versuche: {title}', { title: String(quiz.title) })} wide onClose={onClose}>
      {!data ? (
        <Spinner />
      ) : data.length ? (
        <div className="cr-list">
          {data.map((a) => (
            <Item
              key={a.id}
              tone={a.status === 'pending' ? 'warn' : a.passed ? 'ok' : undefined}
              side={
                <>
                  <StatusBadge status={a.status === 'pending' ? 'pending' : a.passed ? 'approved' : 'rejected'} />
                  <button className="btn small secondary" onClick={() => reset(a)}>
                    {t('Zurücksetzen')}
                  </button>
                </>
              }
            >
              <strong>{a.contact.name}</strong> {t('· Versuch')} {a.attempt_no} · {a.percent} %
              <div className="cr-sub">
                {dt(a.submitted_at)} · {t('{score} von {max} Punkten', { score: String(a.score), max: String(a.max_score) })}
              </div>
            </Item>
          ))}
        </div>
      ) : (
        <Empty>{t('Noch niemand hat das Quiz versucht.')}</Empty>
      )}
    </Modal>
  );
}

function QuizzesTab() {
  const t = useT('quizzes');
  const list = useLoad(() => api.get<any[]>('/api/quizzes'), []);
  const [editing, setEditing] = useState<any>(null);
  const [attempts, setAttempts] = useState<any>(null);
  const open = async (q: any) => {
    const full = await act(() => api.get(`/api/quizzes/${q.id}`));
    if (full) setEditing(full);
  };
  const remove = async (q: any) => {
    if (!confirmAsk(t('Das Quiz „{title}“ mit allen Versuchen löschen? Die Lektion bleibt leer zurück.', { title: String(q.title) }))) return;
    if (await act(() => api.del(`/api/quizzes/${q.id}`), t('Quiz gelöscht'))) list.reload();
  };
  return (
    <Panel
      title={t('Quizze')}
      sub={t('Ein Quiz ist eine Lektion mit Fragen. Es wertet selbst aus und sperrt auf Wunsch die nächste Lektion bis zum Bestehen.')}
      wide
      tour="quiz-list"
      actions={
        <button className="btn" data-tour="quiz-new" onClick={() => setEditing({})}>
          <Icon name="award" /> {t('Neues Quiz')}
        </button>
      }
    >
      {list.loading && !list.data ? (
        <Spinner />
      ) : list.data?.length ? (
        <div className="cr-list">
          {list.data.map((q) => (
            <Item
              key={q.id}
              tone={q.stats.pending ? 'warn' : undefined}
              onClick={() => open(q)}
              side={
                <>
                  {q.stats.pending > 0 && <Badge tone="yellow">{q.stats.pending} {t('zu prüfen')}</Badge>}
                  <button
                    className="btn small secondary"
                    onClick={(e) => {
                      e.stopPropagation();
                      setAttempts(q);
                    }}
                  >
                    {t('Versuche')}
                  </button>
                  <button
                    className="btn small ghost danger-text"
                    onClick={(e) => {
                      e.stopPropagation();
                      void remove(q);
                    }}
                  >
                    {t('Löschen')}
                  </button>
                </>
              }
            >
              <strong>{q.title}</strong>
              <div className="cr-sub">
                {q.course_title} › {q.lesson_title} · {t('{n} Fragen · bestanden ab {percent} %', { n: String(q.question_count), percent: String(q.pass_percent) })} · {q.max_attempts ? t('{max_attempts} Versuche', { max_attempts: String(q.max_attempts) }) : t('unbegrenzt')}
                {q.gate ? (' ' + t('· sperrt die nächste Lektion')) : ''}
              </div>
              <div className="cr-sub">
                {t.plural(q.stats.people, { one: '{n} Person', other: '{n} Personen' })} · {t('{attempts} Versuche · {passed} bestanden', { attempts: String(q.stats.attempts), passed: String(q.stats.passed) })}
              </div>
            </Item>
          ))}
        </div>
      ) : (
        <Empty action={<button className="btn" onClick={() => setEditing({})}>{t('Erstes Quiz anlegen')}</button>}>{t('Noch kein Quiz. Lege es an einer Lektion deines Kurses an.')}</Empty>
      )}
      {editing && <QuizDialog quiz={editing.id ? editing : undefined} onClose={() => setEditing(null)} onSaved={list.reload} />}
      {attempts && <AttemptsDialog quiz={attempts} onClose={() => setAttempts(null)} />}
    </Panel>
  );
}

export function Quizzes({ tab: tabParam }: { tab?: string }) {
  const t = useT('quizzes');
  const [tab, setTab] = useState(['quizzes', 'assignments', 'reviews', 'certificates'].includes(tabParam ?? '') ? tabParam! : 'quizzes');
  const reviews = useLoad(() => api.get('/api/quizzes/reviews'), []);
  const pending = (reviews.data?.counts?.quiz_attempts ?? 0) + (reviews.data?.counts?.assignment_submissions ?? 0);
  return (
    <div className="cr cr-quizzes">
      <PageHead title={t('Quiz & Zertifikate')} sub={t('Wissen prüfen, Aufgaben abnehmen und Zertifikate ausstellen – direkt in deinen Kursen.')}>
        <Link to="courses" className="btn secondary">
          {t('Zu den Kursen')}
        </Link>
      </PageHead>
      {pending > 0 && tab !== 'reviews' && (
        <Callout tone="warn" tour="quiz-pending">
          <strong>{t.plural(pending, { one: '{n} Einreichung wartet auf deine Prüfung.', other: '{n} Einreichungen warten auf deine Prüfung.' })}</strong>{' '}
          <button className="btn small secondary" onClick={() => setTab('reviews')}>
            {t('Jetzt prüfen')}
          </button>
        </Callout>
      )}
      <Tabs
        tabs={[
          ['quizzes', t('Quizze')],
          ['assignments', t('Aufgaben')],
          ['reviews', `${t('Prüfen')}${pending ? ` (${pending})` : ''}`],
          ['certificates', t('Zertifikate')],
        ]}
        value={tab}
        onChange={setTab}
      />
      {tab === 'quizzes' && <QuizzesTab />}
      {tab === 'assignments' && <AssignmentsTab />}
      {tab === 'reviews' && <ReviewsTab data={reviews.data} loading={reviews.loading} reload={reviews.reload} />}
      {tab === 'certificates' && <CertificatesTab />}
    </div>
  );
}
