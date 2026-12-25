import { useEffect, useState } from 'react';
import { api, ago } from '../api';
import { Icon, type IconName } from '../icons';
import { useSession } from '../session';
import { Check, Empty, Link, PageHead, Spinner, Tabs, navigate, useLoad } from '../ui';
import { Mini } from './Mini';
import { EmbedHosts } from './EmbedHosts';
import { Gallery, NewBoard, Starters } from './Templates';
import { useCatalogue } from './store';
import type { BoardItem } from './types';
import { SortableGrid } from '../sortable/Sortable';
import { useT } from '../i18n';

function Card({ b, catalogue, first }: { b: BoardItem; catalogue: ReturnType<typeof useCatalogue>; first?: boolean }) {
  const t = useT('boards');
  return (
    <Link to={`boards/${b.id}`} className="bd-card-link" tour={first ? 'board-card' : undefined}>
      <span className="bd-card-mini" style={b.accent ? ({ '--bd-accent': b.accent } as React.CSSProperties) : undefined}>
        {b.preview?.length ? <Mini cells={b.preview} accent={b.accent} catalogue={catalogue} /> : <span className="bd-card-blank">{t('Leer')}</span>}
      </span>
      <span className="bd-card-info">
        <b>
          <Icon name={(b.icon || 'boards') as IconName} size={15} /> {b.name}
        </b>
        <span className="bd-card-badges">
          {b.scope === 'shared' ? <span className="bd-badge tone-blue">{t('Team')}</span> : <span className="bd-badge">{t('Persönlich')}</span>}
          {b.home && (
            <span className="bd-badge tone-green">
              <Icon name="house" size={11} /> {t('Startseite')}
            </span>
          )}
          {b.access === 'view' && <span className="bd-badge">{t('Nur Ansicht')}</span>}
          {b.viewers.length > 0 && <span className="bd-badge tone-purple">{t('{n} live', { n: b.viewers.length })}</span>}
        </span>
        <span className="muted small">
          {b.mine ? t('{widgets} Widgets · von dir', { widgets: b.widgets }) : t('{widgets} Widgets · von {owner}', { widgets: b.widgets, owner: b.owner_name || t('unbekannt') })} · {ago(b.updated_at)}
        </span>
      </span>
    </Link>
  );
}

/** "Boards": your own and the team's, plus the template gallery. */
export function BoardList({ tab }: { tab: 'boards' | 'vorlagen' }) {
  const t = useT('boards');
  const session = useSession();
  const admin = session.user.role === 'admin';
  const [all, setAll] = useState(false);
  const catalogue = useCatalogue();
  const [creating, setCreating] = useState(false);
  const [hosts, setHosts] = useState(false);
  const { data, error, loading, reload } = useLoad(() => api.get<{ boards: BoardItem[] }>(`/api/boards${all ? '?all=1' : ''}`), [all, session.locationId]);
  useEffect(() => {
    window.dispatchEvent(new Event('pghl:boards'));
  }, [data]);
  const mine = data?.boards.filter((b) => b.mine) ?? [];
  const team = data?.boards.filter((b) => !b.mine && b.scope === 'shared') ?? [];
  const others = data?.boards.filter((b) => !b.mine && b.scope !== 'shared') ?? [];
  const none = data && !data.boards.length;
  return (
    <div className="bd-list-page" data-tour="boards-page">
      <PageHead
        title={t('Boards')}
        sub={t('Software, die sich an dich anpasst. Nicht andersrum. Setze dir aus Bausteinen deine Arbeitsfläche zusammen – per Ziehen oder per Wunsch.')}
      >
        <button type="button" className="btn" onClick={() => setCreating(true)} data-tour="board-new">
          <Icon name="plus" size={15} /> {t('Neues Board')}
        </button>
      </PageHead>
      <Tabs
        tabs={[
          ['boards', t('Meine Boards')],
          ['vorlagen', t('Vorlagen')],
        ]}
        value={tab}
        onChange={(v) => navigate(v === 'boards' ? 'boards' : `boards/${v}`)}
      />
      {tab === 'vorlagen' ? (
        <Gallery catalogue={catalogue} />
      ) : (
        <>
          {error && <p className="bd-error">{error}</p>}
          {loading && !data && <Spinner />}
          {none && (
            <div className="bd-hero">
              <h2>{t('Dein erstes Board')}</h2>
              <p className="muted">{t('Starte mit einem fertigen Board – du kannst danach alles verschieben, ergänzen oder per Wunsch umbauen.')}</p>
              <Starters catalogue={catalogue} />
              <p>
                <button type="button" className="btn secondary" onClick={() => setCreating(true)}>
                  {t('Leeres Board anlegen')}
                </button>
              </p>
            </div>
          )}
          {mine.length > 0 && (
            <section className="bd-section">
              <h3>{t('Meine Boards')}</h3>
              <SortableGrid id="boards.mine" className="bd-cards">
                {mine.map((b, i) => (
                  <Card key={b.id} b={b} catalogue={catalogue} first={i === 0} />
                ))}
              </SortableGrid>
            </section>
          )}
          {team.length > 0 && (
            <section className="bd-section">
              <h3>{t('Geteilt im Team')}</h3>
              <SortableGrid id="boards.team" className="bd-cards">
                {team.map((b) => (
                  <Card key={b.id} b={b} catalogue={catalogue} />
                ))}
              </SortableGrid>
            </section>
          )}
          {others.length > 0 && (
            <section className="bd-section">
              <h3>{t('Persönliche Boards anderer')}</h3>
              <SortableGrid id="boards.others" className="bd-cards">
                {others.map((b) => (
                  <Card key={b.id} b={b} catalogue={catalogue} />
                ))}
              </SortableGrid>
            </section>
          )}
          {data && data.boards.length > 0 && !mine.length && !team.length && !others.length && <Empty>{t('Keine Boards.')}</Empty>}
          {admin && (
            <div className="bd-admin-row">
              <Check checked={all} onChange={setAll} label={t('Als Admin auch die persönlichen Boards anderer zeigen')} />
              <button type="button" className="btn ghost small" onClick={() => setHosts(true)}>
                <Icon name="monitor" size={14} /> {t('Freigegebene Einbettungs-Adressen')}
              </button>
            </div>
          )}
        </>
      )}
      {hosts && <EmbedHosts onClose={() => setHosts(false)} />}
      {creating && <NewBoard catalogue={catalogue} onClose={() => (setCreating(false), reload())} />}
    </div>
  );
}
