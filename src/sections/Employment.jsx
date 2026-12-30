import { Briefcase } from 'lucide-react'
import experience from '../data/experience.js'
import SectionHead from '../components/ui/SectionHead.jsx'
import DetectionBox from '../components/ui/DetectionBox.jsx'
import useReveal from '../hooks/useReveal.js'

export default function Employment() {
  const ref = useReveal({ stagger: 80 })

  return (
    <section className="section job" id="experience" ref={ref}>
      <div className="scrim scrim--full" aria-hidden="true" />
      <div className="wrap">
        <SectionHead idx="02" title="Experience" note="where I work now" />

        {experience.map((e) => (
          <DetectionBox key={e.id} className="job__box" label="current_role" conf="1.00" locked>
            <article className="job__card">
              <div className="job__main">
                <p className="job__when mono">
                  <Briefcase size={14} strokeWidth={2.2} aria-hidden="true" />
                  <time dateTime={e.start}>{e.period}</time>
                  <span className="chip chip--signal">{e.type}</span>
                </p>

                <h3 className="job__role">{e.role}</h3>
                <p className="job__org">{e.org}</p>
                <p className="job__unit mono">{e.unit} · {e.place}</p>

                <p className="job__summary prose">{e.summary}</p>

                <ul className="job__metrics">
                  {e.metrics.map((m) => (
                    <li key={m.key} className="metric">
                      <span className="metric__val">{m.val}</span>
                      <span className="metric__key">{m.key}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="job__side">
                <dl className="job__points">
                  {e.points.map((p) => (
                    <div key={p.title} data-reveal-child>
                      <dt className="mono">{p.title}</dt>
                      <dd className="prose">{p.text}</dd>
                    </div>
                  ))}
                </dl>

                <ul className="job__stack" aria-label="Stack">
                  {e.stack.map((s) => (
                    <li key={s} className="chip">{s}</li>
                  ))}
                </ul>
                <p className="job__status mono">{e.status}</p>
              </div>
            </article>
          </DetectionBox>
        ))}
      </div>
    </section>
  )
}
