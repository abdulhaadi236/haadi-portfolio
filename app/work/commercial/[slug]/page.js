import { notFound } from 'next/navigation'
import { commercial } from '../../../data/commercial'

export function generateStaticParams() {
  return commercial.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }) {
  const p = commercial.find((c) => c.slug === params.slug)
  return p ? { title: p.title } : {}
}

export default function CommercialProject({ params }) {
  const p = commercial.find((c) => c.slug === params.slug)
  if (!p) notFound()

  return (
    <main className="page work-detail">
      <div className="work-detail__inner">
        {p.videos?.map((v) => (
          <video
            key={v.src}
            className="commercial__shot"
            src={v.src}
            poster={v.poster}
            aria-label={v.label}
            preload="none"
            playsInline
            controls={!v.loop}
            autoPlay={v.loop}
            muted={v.loop}
            loop={v.loop}
          />
        ))}
        {p.images.length > 0 && (
          <div className="commercial__gallery">
            {p.images.map((src, i) => <img key={src} src={src} alt={`${p.title}, image ${i + 1}`} loading="lazy" />)}
          </div>
        )}
        {!p.images.length && !p.videos && <div className="commercial__empty">Images to come</div>}
        <dl className="work-detail__meta">
          <div><dt>Title :</dt><dd>{p.title}</dd></div>
          {p.kind && <div><dt>Type :</dt><dd>{p.kind}</dd></div>}
          {p.year && <div><dt>Year :</dt><dd>{p.year}</dd></div>}
          {p.tools && <div><dt>Tools :</dt><dd>{p.tools}</dd></div>}
        </dl>
        {p.summary && <div className="work-detail__section"><p>{p.summary}</p></div>}
        {p.behance && <a className="commercial__pdf" href={p.behance} target="_blank" rel="noreferrer">View on Behance</a>}
        {p.pdf && <a className="commercial__pdf" href={p.pdf} target="_blank" rel="noreferrer">View project PDF</a>}
      </div>
    </main>
  )
}
