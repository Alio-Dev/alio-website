import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Layout from '../components/Layout';
import ContactModal from '../components/ContactModal';
import AlioLabsBadge from '../components/AlioLabsBadge';
import { PROJECT_MEDIA } from '../data/projectMedia';
import { asset } from '../lib/assetUrl';
import { Seo } from '../components/Seo';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Breadcrumb } from '../components/ui/Breadcrumb';
import { Skeleton } from '../components/ui/Skeleton';
import { EmptyState } from '../components/ui/EmptyState';
import { useLanguage } from '../hooks/useLanguage';
import { useLocalizedPicker } from '../lib/cms/useLocalized';
import { listCaseStudies, getMediaPublicUrl } from '../lib/cms/api';
import type { CaseStudy } from '../lib/cms/types';

/** /case-studies/:slug — challenge/solution/results the admin already
 * writes in /gestao, finally rendered somewhere on the public site. */
export default function CaseStudyDetailPage() {
  const { slug } = useParams();
  const { currentLanguage } = useLanguage();
  const isPt = currentLanguage === 'pt';
  const pick = useLocalizedPicker();
  const [study, setStudy] = useState<CaseStudy | null | undefined>(undefined);

  const [inquiring, setInquiring] = useState(false);

  useEffect(() => {
    if (!slug) { setStudy(null); return; }
    let cancelled = false;
    listCaseStudies({ onlyPublished: true })
      .then((all) => { if (!cancelled) setStudy(all.find((c) => c.slug === slug) ?? null); })
      .catch(() => { if (!cancelled) setStudy(null); });
    return () => { cancelled = true; };
  }, [slug]);

  if (study === undefined) {
    return (
      <Layout showBackButton>
        <div className="mx-auto max-w-prose px-4 py-16 sm:px-6 lg:px-8">
          <Skeleton className="h-96 w-full" />
        </div>
      </Layout>
    );
  }

  if (!study) {
    return (
      <Layout showBackButton>
        <div className="mx-auto max-w-prose px-4 py-16 sm:px-6 lg:px-8">
          <EmptyState
            title={isPt ? 'Caso não encontrado' : 'Case study not found'}
            action={<Link to="/case-studies"><Button variant="outline">{isPt ? '← Voltar aos casos' : '← Back to case studies'}</Button></Link>}
          />
        </div>
      </Layout>
    );
  }

  const title = pick(study.title);
  const challenge = study.challenge ? pick(study.challenge) : '';
  const solution = study.solution ? pick(study.solution) : '';
  const results = study.results ? pick(study.results) : '';

  const media = slug ? PROJECT_MEDIA[slug] : undefined;

  return (
    <Layout showBackButton>
      <Seo title={title} description={pick(study.summary)} path={`/case-studies/${slug ?? ''}`} />
      <article className="bg-bg py-16">
        <div className="mx-auto max-w-prose px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            className="mb-6"
            items={[{ label: isPt ? 'Casos de Estudo' : 'Case Studies', href: '/case-studies' }, { label: title }]}
          />

          {study.cover_path && (
            <img src={getMediaPublicUrl(study.cover_path)} alt="" className="mb-8 w-full rounded-xl object-cover" />
          )}

          {media?.own && <AlioLabsBadge className="mb-4" />}

          {study.industry && (
            <div className="mb-3 flex items-center gap-2">
              <Badge variant="brand" size="sm">{study.industry}</Badge>
            </div>
          )}

          <h1 className="font-display text-h1 text-primary">{title}</h1>
          {study.client && !media?.own && <p className="mt-3 text-body-s text-tertiary">{study.client}</p>}
          <p className="mt-6 text-body-l text-secondary">{pick(study.summary)}</p>
          <Button className="mt-6" onClick={() => setInquiring(true)}>
            {isPt ? 'Pedir informações sobre este projecto' : 'Ask about this project'}
          </Button>

          <div className="mt-10 flex flex-col gap-8">
            {challenge && (
              <div>
                <h2 className="font-display text-h3 text-primary">{isPt ? 'Desafio' : 'Challenge'}</h2>
                <p className="mt-2 text-body-m text-secondary">{challenge}</p>
              </div>
            )}
            {solution && (
              <div>
                <h2 className="font-display text-h3 text-primary">{isPt ? 'Solução' : 'Solution'}</h2>
                <p className="mt-2 whitespace-pre-line text-body-m text-secondary">{solution}</p>
              </div>
            )}
            {results && (
              <div>
                <h2 className="font-display text-h3 text-primary">{isPt ? 'Resultados' : 'Results'}</h2>
                <p className="mt-2 text-body-m text-secondary">{results}</p>
              </div>
            )}
          </div>

          {media && (
            <div className="mt-10 flex flex-col gap-10">
              <div>
                <h2 className="font-display text-h3 text-primary">{isPt ? 'Principais funcionalidades' : 'Main features'}</h2>
                <ul className="mt-3 list-disc space-y-1 pl-5 text-body-m text-secondary">
                  {media.features.map((f) => <li key={f.en}>{isPt ? f.pt : f.en}</li>)}
                </ul>
              </div>
              {media.shots.length > 0 && (
                <div>
                  <h2 className="font-display text-h3 text-primary">{isPt ? 'Ecrãs' : 'Screenshots'}</h2>
                  <div className="mt-4 grid grid-cols-2 items-start gap-4">
                    {media.shots.map((shot) => (
                      <figure key={shot.src}>
                        <a href={asset(shot.src)} target="_blank" rel="noopener noreferrer">
                          <img src={asset(shot.src)} alt={isPt ? shot.pt : shot.en} loading="lazy" className="w-full rounded-lg border border-border-subtle" />
                        </a>
                        <figcaption className="mt-2 text-caption text-tertiary">{isPt ? shot.pt : shot.en}</figcaption>
                      </figure>
                    ))}
                  </div>
                </div>
              )}
              <div>
                <h2 className="font-display text-h3 text-primary">{isPt ? 'Tecnologias' : 'Tech stack'}</h2>
                <div className="mt-3 flex flex-wrap gap-2">
                  {media.tech.map((tech) => <Badge key={tech} variant="brand" size="sm">{tech}</Badge>)}
                </div>
              </div>
            </div>
          )}

          <div className="mt-12 flex flex-wrap gap-3 border-t border-border-subtle pt-8">
            <Button onClick={() => setInquiring(true)}>{isPt ? 'Pedir informações' : 'Ask about it'}</Button>
            <Link to="/case-studies"><Button variant="outline">{isPt ? '← Voltar aos casos' : '← Back to case studies'}</Button></Link>
          </div>
        </div>
      </article>
      <ContactModal key={slug} project={title} isOpen={inquiring} onClose={() => setInquiring(false)} />
    </Layout>
  );
}
