import { notFound } from 'next/navigation'
import { commercial } from '../../../data/commercial'

export function generateStaticParams() {
  return commercial.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const p = commercial.find((c) => c.slug === slug)
  return p ? { title: p.title } : {}
}

const PREVIEW = 4

export default async function CommercialProject({ params }) {
  const { slug } = await params
  const p = commercial.find((c) => c.slug === slug)
  if (!p) notFound()

  // A short preview first (looping clips and a few images); the rest opens on request
  const loops = (p.videos || []).filter((v) => v.loop)
  const films = (p.videos || []).filter((v) => !v.loop)
  const video = (v) => (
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
  )
  const gallery = (images, start) =>
    images.length > 0 && (
      <div className="commercial__gallery">
        {images.map((src, i) => <img key={src} src={src} alt={`${p.title}, image ${start + i + 1}`} loading="lazy" />)}
      </div>
    )

  return (
    <main className="page work-detail">
      <div className="work-detail__inner">
        {p.youtube?.map((y) => (
          <figure key={y.id} className="commercial__youtube">
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${y.id}?rel=0`}
              title={y.title}
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
              loading="lazy"
            />
            <figcaption>{y.title}</figcaption>
          </figure>
        ))}
        {loops.map(video)}
        {gallery(p.images.slice(0, PREVIEW), 0)}
        {(films.length > 0 || p.images.length > PREVIEW) && (
          <details className="commercial__more">
            <summary>See the full project</summary>
            {films.map(video)}
            {gallery(p.images.slice(PREVIEW), PREVIEW)}
          </details>
        )}
        {!p.images.length && !p.videos && !p.youtube && <div className="commercial__empty">Images to come</div>}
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
