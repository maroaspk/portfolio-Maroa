import { useParams, Link } from "react-router-dom";
import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import { SiteHeader } from "@/components/ui/site-header";
import { SiteFooter } from "@/components/ui/site-footer";
import { Eyebrow, FadeUp, MediaOrPlaceholder } from "@/components/ui/editorial";
import { getProjectBySlug, getAdjacentProjects, getProjectRatio, getGalleryItemId, type GalleryItem } from "@/lib/projects";
import { profile } from "@/lib/profile";
import { projectThemeStyle } from "@/lib/color";
import { asset } from "@/lib/assets";
import { PillLink } from "@/components/ui/pill-link";
import { TikTokEmbed } from "@/components/ui/tiktok-embed";
import { useI18n } from "@/lib/i18n";
import { SmartImage } from "@/components/ui/smart-image";

/**
 * Project detail — keeps the template's split layout (sticky image left, copy right).
 * Everything is optional in the data, so missing fields simply don't render.
 */

const RULE = "1px solid var(--project-rule, var(--hero-border))";
const LABEL_STYLE = { color: "var(--project-accent, var(--hero-paragraphs))", opacity: 0.85 } as const;

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="grid grid-cols-[120px_1fr] gap-6 py-4" style={{ borderBottom: RULE }}>
      <dt className="text-xs uppercase tracking-[2px] pt-0.5" style={LABEL_STYLE}>
        {label}
      </dt>
      <dd style={{ color: "var(--hero-dark)" }}>{value}</dd>
    </div>
  );
}

/**
 * Brand index for galleries: logo (or typographic wordmark) per item.
 * Clicking swaps the main image and scrolls to that item's explanation.
 */
function BrandIndex({
  items,
  activeId,
  onSelect,
}: {
  items: GalleryItem[];
  activeId: string | null;
  onSelect: (item: GalleryItem, id: string) => void;
}) {
  const { t, L } = useI18n();
  const [failedLogos, setFailedLogos] = useState<Record<string, boolean>>({});
  return (
    <div className="flex flex-wrap items-center gap-x-10 gap-y-4 py-6" style={{ borderBottom: RULE }}>
      {items.map((item, i) => {
        const id = getGalleryItemId(item, i);
        const isActive = activeId === id;
        const showLogo = item.logo && !failedLogos[id];
        const title = L(item.title) ?? "";
        return (
          <button
            key={id}
            type="button"
            onClick={() => onSelect(item, id)}
            aria-label={`${t("project.viewAnalogy")}: ${title}`}
            className="transition-opacity hover:opacity-100"
            style={{ opacity: isActive ? 1 : 0.55, color: "var(--hero-dark)" }}
          >
            {showLogo ? (
              <img
                src={asset(item.logo)}
                alt={title}
                className="h-7 md:h-8 w-auto max-w-[150px] object-contain transition-[filter] duration-300"
                style={{ filter: isActive ? "none" : "grayscale(1)" }}
                onError={() => setFailedLogos((f) => ({ ...f, [id]: true }))}
              />
            ) : (
              <span className="text-xl md:text-2xl tracking-[0.02em]" style={{ fontFamily: "'Host Grotesk', sans-serif" }}>
                {title}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

const ProjectDetail = () => {
  const { slug } = useParams<{ slug: string }>();
  const { t, L } = useI18n();
  const project = getProjectBySlug(slug || "");
  const { prev, next } = getAdjacentProjects(slug || "");
  const [activeImage, setActiveImage] = useState<string | undefined>(undefined);
  const [activeId, setActiveId] = useState<string | null>(null);

  // Reset the selected analogy when navigating between projects.
  useEffect(() => {
    setActiveImage(undefined);
    setActiveId(null);
  }, [slug]);

  const handleSelect = (item: GalleryItem, id: string) => {
    setActiveImage(item.src);
    setActiveId(id);
    document.getElementById(`gallery-${id}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  if (!project) {
    return (
      <div
        className="min-h-screen flex items-center justify-center"
        style={{ backgroundColor: "var(--hero-light)", fontFamily: "'Host Grotesk', sans-serif" }}
      >
        <SiteHeader />
        <div className="text-center">
          <h1 className="text-2xl mb-4" style={{ color: "var(--hero-dark)" }}>
            {t("project.notFound")}
          </h1>
          <Link to="/projects" className="underline" style={{ color: "var(--hero-paragraphs)" }}>
            {t("project.back")}
          </Link>
        </div>
      </div>
    );
  }

  const { w, h } = getProjectRatio(project);
  const title = L(project.title) ?? "";
  const meta = [L(project.category), project.year].filter(Boolean).join(" · ");
  const paragraphs = (Array.isArray(project.description) ? project.description : project.description ? [project.description] : [])
    .map((p) => L(p) ?? "")
    .filter(Boolean);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className="min-h-screen flex flex-col"
      style={{
        ...projectThemeStyle(project.accent),
        backgroundColor: "var(--project-bg, var(--hero-light))",
        transition: "background-color 0.6s ease",
        fontFamily: "'Host Grotesk', sans-serif",
        color: "var(--hero-paragraphs)",
      }}
    >
      <SiteHeader />

      {/* Close / back on mobile */}
      <div className="absolute top-6 right-6 z-10 md:hidden">
        <Link to="/projects" aria-label={t("project.back")} className="hover:opacity-60 transition-opacity" style={{ color: "var(--hero-dark)" }}>
          <X size={28} strokeWidth={1.5} />
        </Link>
      </div>

      {/* Split layout */}
      <div className="flex-1 flex flex-col md:flex-row">
        {/* Left: main image */}
        <div className="w-full md:w-1/2 md:h-screen md:sticky md:top-0">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7 }} className="w-full h-[50vh] md:h-full">
            <MediaOrPlaceholder
              key={activeImage ?? project.image}
              src={activeImage ?? project.image}
              alt={title}
              aspectRatio={`${w}/${h}`}
              label={project.audio ? t("project.audio") : t("project.image")}
              logo={project.logo}
              sizes="(min-width: 768px) 50vw, 100vw"
              fetchPriority="high"
              className="h-full"
              style={{ aspectRatio: "auto", height: "100%", backgroundColor: "var(--project-surface, rgba(18,18,17,0.04))" }}
              loading="eager"
            />
          </motion.div>
        </div>

        {/* Right: copy */}
        <div className="w-full md:w-1/2 flex flex-col justify-between px-8 md:px-14 lg:px-20 py-12 md:py-16 md:pt-28">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5, delay: 0.2 }}>
            <Eyebrow className="mb-6" tone="accent">
              {meta}
            </Eyebrow>
            <h1 className="text-3xl md:text-4xl mb-6" style={{ color: "var(--hero-dark)", lineHeight: 1.15 }}>
              {title}
            </h1>

            {project.academic && (
              <p className="-mt-3 mb-8 text-sm" style={{ opacity: 0.75 }}>
                {t("project.academic")}
              </p>
            )}

            {project.award && (
              <p
                className="inline-flex items-center gap-3 mb-8 text-xs uppercase tracking-[2px]"
                style={{ color: "var(--project-accent, var(--hero-red))" }}
              >
                <span aria-hidden="true" style={{ display: "inline-block", width: 12, height: 1, backgroundColor: "currentColor" }} />
                <span>
                  {t("project.awarded")} · {L(project.award)}
                  {project.awardCertificate && (
                    <>
                      {" · "}
                      <a
                        href={asset(project.awardCertificate)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="underline hover:opacity-70 transition-opacity"
                      >
                        {t("project.viewCertificate")}
                      </a>
                    </>
                  )}
                </span>
              </p>
            )}

            {paragraphs.length > 0 && (
              <div className="flex flex-col gap-4 text-sm leading-relaxed mb-12" style={{ maxWidth: 460 }}>
                {paragraphs.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}

            {/* Brand index (e.g. one analogy per brand) */}
            {project.brandIndex && project.gallery && project.gallery.length > 0 && (
              <div className="mb-12" style={{ borderTop: RULE }}>
                <Eyebrow className="pt-6" tone="accent">
                  {t("project.selectBrand")}
                </Eyebrow>
                <BrandIndex items={project.gallery} activeId={activeId} onSelect={handleSelect} />
              </div>
            )}

            {/* Document viewer / external links */}
            {(project.document || (project.links && project.links.length > 0)) && (
              <div className="flex flex-wrap gap-3 mb-12">
                {project.document && (
                  <PillLink to={`/projects/${project.slug}/read`} tone="accent" size="sm">
                    {t("project.readFull")}
                  </PillLink>
                )}
                {project.links?.map((l) => (
                  <PillLink key={l.href} href={l.href} external tone="accent" size="sm">
                    {L(l.label)}
                  </PillLink>
                ))}
              </div>
            )}

            {/* Facts */}
            <dl className="text-sm" style={{ borderTop: RULE }}>
              {project.role && <Fact label={t("project.role")} value={L(project.role) ?? ""} />}
              {project.context && <Fact label={t("project.context")} value={L(project.context) ?? ""} />}
              {(project.period || project.year) && <Fact label={t("project.date")} value={L(project.period) ?? project.year ?? ""} />}
              {project.tools && project.tools.length > 0 && (
                <Fact label={t("project.tools")} value={project.tools.map((x) => L(x)).join(", ")} />
              )}
            </dl>

            {/* Optional audio (e.g. radio ad) */}
            {project.audio && (
              <div className="mt-12">
                <Eyebrow className="mb-4" tone="accent">
                  {t("project.listen")}
                </Eyebrow>
                <audio controls preload="metadata" src={asset(project.audio)} className="w-full" style={{ maxWidth: 460 }}>
                  {t("project.audioUnsupported")}
                </audio>
              </div>
            )}

            {/* TikTok videos */}
            {project.videos && project.videos.length > 0 && (
              <div className="mt-14">
                <Eyebrow className="mb-6" tone="accent">
                  {t("project.videos")}
                </Eyebrow>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {project.videos.map((url) => (
                    <TikTokEmbed key={url} url={url} />
                  ))}
                </div>
              </div>
            )}

            {/* Optional gallery with captions */}
            {project.gallery && project.gallery.length > 0 && (
              <div className="mt-14 flex flex-col gap-12">
                {project.gallery.map((item, i) => {
                  const itemTitle = L(item.title);
                  const caption = L(item.caption);
                  return (
                    <FadeUp key={item.src} delay={0.05}>
                      <div id={`gallery-${getGalleryItemId(item, i)}`} style={{ scrollMarginTop: 96 }} />
                      <SmartImage src={item.src} alt={itemTitle ?? `${title} — ${i + 1}`} sizes="(min-width: 768px) 40vw, 100vw" className="w-full object-cover" />
                      {(itemTitle || caption) && (
                        <div className="mt-4" style={{ maxWidth: 460 }}>
                          {itemTitle && (
                            <p className="text-sm mb-2" style={{ color: "var(--hero-dark)" }}>
                              {itemTitle}
                            </p>
                          )}
                          {caption && <p className="text-sm leading-relaxed">{caption}</p>}
                        </div>
                      )}
                    </FadeUp>
                  );
                })}
              </div>
            )}

            <p className="mt-14 text-sm">
              {t("project.interested")}{" "}
              <a
                href={`mailto:${profile.contact.email}`}
                className="underline hover:opacity-70 transition-opacity"
                style={{ color: "var(--hero-dark)", textDecorationColor: "var(--project-accent, currentColor)" }}
              >
                {t("project.getInTouch")}
              </a>
              .
            </p>
          </motion.div>

          {/* Prev / Next */}
          <div className="mt-16 pt-8 flex justify-between items-center gap-6" style={{ borderTop: RULE }}>
            {prev ? (
              <Link to={`/projects/${prev.slug}`} className="inline-flex items-center gap-3 text-sm tracking-wide hover:opacity-70 transition-opacity group">
                <ArrowLeft size={16} className="shrink-0 group-hover:-translate-x-1 transition-transform" />
                <span>
                  <span className="block text-xs uppercase tracking-widest mb-1" style={LABEL_STYLE}>
                    {t("project.previous")}
                  </span>
                  <span style={{ color: "var(--hero-dark)" }}>{L(prev.title)}</span>
                </span>
              </Link>
            ) : (
              <Link to="/projects" className="text-sm underline hover:opacity-70 transition-opacity" style={{ color: "var(--hero-dark)" }}>
                {t("project.all")}
              </Link>
            )}
            {next ? (
              <Link to={`/projects/${next.slug}`} className="inline-flex items-center gap-3 text-sm tracking-wide hover:opacity-70 transition-opacity text-right group">
                <span>
                  <span className="block text-xs uppercase tracking-widest mb-1" style={LABEL_STYLE}>
                    {t("project.next")}
                  </span>
                  <span style={{ color: "var(--hero-dark)" }}>{L(next.title)}</span>
                </span>
                <ArrowRight size={16} className="shrink-0 group-hover:translate-x-1 transition-transform" />
              </Link>
            ) : (
              <div />
            )}
          </div>
        </div>
      </div>

      <SiteFooter />
    </motion.div>
  );
};

export default ProjectDetail;
