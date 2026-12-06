import { STATS } from '@/lib/content';

export default function Impact() {
  return (
    <section id="impact" className="band band-ink">
      <div className="wrap stats">
        {STATS.map(s => (
          <div className={`stat ${s.accent} reveal`} key={s.label}>
            <b>{s.prefix}<span className="count" data-to={s.to} data-sep={s.sep ? '1' : undefined}>0</span>{s.suffix}</b>
            <span>{s.label}</span><em>{s.note}</em>
          </div>
        ))}
      </div>
    </section>
  );
}
