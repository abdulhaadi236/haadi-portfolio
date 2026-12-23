import { notFound } from 'next/navigation'
import { works } from '../../../data/works'

// One page per work (Figma: Youtube Embed frame): the video and its details.
export function generateStaticParams() {
  return works.map((work) => ({ slug: work.slug }))
}

export async function generateMetadata({ params }) {
  const { slug } = await params
  const work = works.find((w) => w.slug === slug)
  return work ? { title: work.title } : {}
}

const youtubeId = (url) => url.split('/').pop().split('?')[0]

export default async function WorkPage({ params }) {
  const { slug } = await params
  const work = works.find((w) => w.slug === slug)
  if (!work) notFound()

  return (
    <main className="page work-detail">
      <div className="work-detail__inner">
        <div className="work-detail__video">
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${youtubeId(work.youtube)}?rel=0`}
            title={work.title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>

        <dl className="work-detail__meta">
          <div>
            <dt>Title :</dt>
            <dd>{work.title}</dd>
          </div>
          {work.year && (
            <div>
              <dt>Year :</dt>
              <dd>{work.year}</dd>
            </div>
          )}
          <div>
            <dt>Medium :</dt>
            <dd>{work.medium}</dd>
          </div>
          <div>
            <dt>Duration :</dt>
            <dd>{work.duration}</dd>
          </div>
        </dl>

        {work.about.length > 0 && (
          <div className="work-detail__section">
            {work.about.map((text) => <p key={text}>{text}</p>)}
          </div>
        )}
      </div>
    </main>
  )
}
