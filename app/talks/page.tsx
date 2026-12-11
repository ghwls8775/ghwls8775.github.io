import { LocationText } from '@/components/location-text';
import { ExternalLink } from '@/components/external-link';
import { PageIntro } from '@/components/page-intro';
import { SiteFooter } from '@/components/site-footer';
import { SiteHeader } from '@/components/site-header';
import { TalkList } from '@/components/talk-list';
import { domesticTalks, internationalTalks, publicTalks, upcomingTalks } from '@/lib/content';
import { pageMetadata } from '@/lib/metadata';

export const metadata = pageMetadata('Talks | Hojin Chu', 'Invited, contributed, and public presentations by graph theorist Hojin Chu.', '/talks/');

const talkMoments = [
  { src: '/talks/ilas-2025-talk.jpg', width: 1280, height: 759, caption: 'Photo from my talk at ILAS 2025' },
  { src: '/talks/ilas-2025-group.jpg', width: 1280, height: 756, caption: 'Group photo from ILAS 2025' },
  { src: '/talks/canadam-2025-group.jpg', width: 1280, height: 751, caption: 'Group photo from CanaDAM 2025' },
  { src: '/talks/dma-2026-group.jpg', width: 1280, height: 754, caption: 'Group photo from DMA 2026' },
] as const;

const researchTalks = [...internationalTalks, ...domesticTalks].sort((a, b) =>
  Date.parse(b.date.replace(/–\d+/, '')) - Date.parse(a.date.replace(/–\d+/, '')),
);
const invitedTalks = researchTalks.filter((talk) => talk.type === 'Invited' || talk.type === 'Minisymposium');
const contributedTalks = researchTalks.filter((talk) => talk.type === 'Contributed');

export default function TalksPage() {
  return (
    <>
      <SiteHeader active="talks" />
      <main>
        <PageIntro title="Talks">
          <p>I present my work at international conferences, combinatorics workshops, seminars, and public programs that bring graph theory to wider audiences.</p>
        </PageIntro>

        <section className="content-section page-shell talks-page">
          {upcomingTalks.length > 0 && (
            <div className="talk-group talk-group--upcoming">
              <div className="list-title"><h2>Upcoming talks</h2><span>{String(upcomingTalks.length).padStart(2, '0')}</span></div>
              <TalkList items={upcomingTalks} />
            </div>
          )}
          <div className="talk-group talk-group--international">
            <div className="list-title"><h2>Invited talks</h2><span>{String(invitedTalks.length).padStart(2, '0')}</span></div>
            <TalkList items={invitedTalks} showType={false} />
          </div>
          <div className="talk-group talk-group--international">
            <div className="list-title"><h2>Contributed talks</h2><span>{String(contributedTalks.length).padStart(2, '0')}</span></div>
            <TalkList items={contributedTalks} showType={false} />
          </div>
          <section className="talk-moments" aria-labelledby="talk-moments-title">
            <div className="talk-moments-heading">
              <div><p className="kicker">Conference moments</p><h2 id="talk-moments-title">Mathematics in community.</h2></div>
              <p>Talks are where ideas meet people—from a seminar room to an international conference.</p>
            </div>
            <div className="talk-photo-grid">
              {talkMoments.map((photo) => (
                <figure className="talk-photo-card" key={photo.src}>
                  <img src={photo.src} alt={photo.caption} width={photo.width} height={photo.height} loading="lazy" />
                  <figcaption>{photo.caption}</figcaption>
                </figure>
              ))}
            </div>
          </section>
          <div className="talk-group talk-group--public">
            <div className="list-title"><h2>Public & outreach talks</h2><span>{String(publicTalks.length).padStart(2, '0')}</span></div>
            <div className="talk-list">
              {publicTalks.map(([type, event, date, place, title, links]) => (
                <article className="talk-row" key={title}>
                  <div className="talk-meta"><span>{type}</span><time>{date}</time><small><LocationText text={place} /></small></div>
                  <div className="talk-main"><h3>{event}</h3><p>{title}</p></div>
                  <div className="talk-link">{links.map(([label, href]) => <ExternalLink key={href} href={href}>{label} ↗</ExternalLink>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  );
}
