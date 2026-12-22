import Link from 'next/link'
import { commercial } from '../../data/commercial'

export const metadata = { title: 'Commercial Work' }

export default function Commercial() {
  return (
    <main className="page commercial">
      <h1 className="visually-hidden">Commercial Work</h1>
      <section className="commercial__section">
        <h2 className="commercial__heading">Showreel</h2>
        <div className="commercial__reel work-detail__video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/jKV_FKID8Zk?rel=0"
            title="Abdul Haadi showreel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
      </section>
      {[...new Set(commercial.map((p) => p.section))].map((section) => (
        <section key={section} className="commercial__section">
          <h2 className="commercial__heading">{section}</h2>
          <ul className="commercial__grid">
            {commercial.filter((p) => p.section === section).map((p) => (
              <li key={p.slug}>
                <Link href={`/work/commercial/${p.slug}`} className="commercial__card">
                  {p.cover || p.images[0] ? <img src={p.cover || p.images[0]} alt="" loading="lazy" /> : <div className="commercial__empty">Image to come</div>}
                  <span>{p.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      ))}
    </main>
  )
}
