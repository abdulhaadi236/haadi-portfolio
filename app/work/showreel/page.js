export const metadata = { title: 'Showreel' }

export default function Showreel() {
  return (
    <main className="page work-detail">
      <h1 className="visually-hidden">Showreel</h1>
      <div className="work-detail__inner">
        <div className="work-detail__video">
          <iframe
            src="https://www.youtube-nocookie.com/embed/jKV_FKID8Zk?rel=0"
            title="Abdul Haadi showreel"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
            referrerPolicy="strict-origin-when-cross-origin"
            allowFullScreen
          />
        </div>
        <div className="work-detail__section">
          <p>
            The showreel brings together the artist’s visual art, commissioned and commercial work. The first
            half presents the visual art, and the second half presents the commissioned and commercial work.
          </p>
        </div>
      </div>
    </main>
  )
}
