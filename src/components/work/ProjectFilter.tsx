"use client";

import { useState, useMemo } from "react";
import { Row, Text } from "@once-ui-system/core";
import { motion, AnimatePresence } from "framer-motion";
import { ProjectCard } from "@/components";
import { useLanguage } from "@/components/LanguageContext";
import type { ProjectData } from "./Projects";
import styles from "./ProjectFilter.module.scss";

interface ProjectFilterProps {
  posts: ProjectData[];
}

/** Normalises a tag for grouping — "Frontend Premium" and "Frontend" → "Frontend" etc. */
function normTag(tag: string) {
  if (!tag) return "Other";
  const t = tag.trim();
  if (/front[-\s]?end/i.test(t)) return "Frontend";
  if (/back[-\s]?end|api/i.test(t)) return "Backend";
  if (/full[\s-]?stack/i.test(t)) return "Full Stack";
  if (/e[\s-]?commerce/i.test(t)) return "E-commerce";
  return t;
}

export function ProjectFilter({ posts }: ProjectFilterProps) {
  const { currentLanguage, localePath } = useLanguage();

  // 👈 Mudamos para "*" para criar um estado neutro de idioma
  const [active, setActive] = useState<string>("*");

  const t = {
    pt: {
      all: "Todos",
      filterLabel: "Filtrar projetos por especialidade",
      results: (count: number, tag: string) =>
        `${count} ${count === 1 ? "projeto" : "projetos"} em ${tag}`,
      noProjects: "Nenhum projeto nesta categoria.",
    },
    en: {
      all: "All",
      filterLabel: "Filter projects by specialty",
      results: (count: number, tag: string) =>
        `${count} ${count === 1 ? "project" : "projects"} in ${tag}`,
      noProjects: "No projects in this category.",
    },
  }[currentLanguage];

  const visiblePosts = useMemo(
    () =>
      posts
        .filter((p) => !p.metadata.draft)
        .sort(
          (a, b) =>
            new Date(b.metadata.publishedAt).getTime() -
            new Date(a.metadata.publishedAt).getTime(),
        ),
    [posts],
  );

  /* Collect unique normalised tags */
  const tags = useMemo(() => {
    const counts = new Map<string, number>();
    visiblePosts.forEach((p) => {
      const raw =
        currentLanguage === "pt"
          ? p.metadata.tag_pt || p.metadata.tag
          : p.metadata.tag_en || p.metadata.tag;
      if (raw) {
        const normalized = normTag(raw);
        counts.set(normalized, (counts.get(normalized) ?? 0) + 1);
      }
    });
    return ["*", ...Array.from(counts.keys()).sort()].map((tag) => ({
      name: tag,
      count: tag === "*" ? visiblePosts.length : (counts.get(tag) ?? 0),
    }));
  }, [visiblePosts, currentLanguage]);

  const filtered = useMemo(
    () =>
      active === "*" // 👈 A verificação agora é sempre com "*"
        ? visiblePosts
        : visiblePosts.filter((p) => {
            const raw =
              currentLanguage === "pt"
                ? p.metadata.tag_pt || p.metadata.tag
                : p.metadata.tag_en || p.metadata.tag;
            return normTag(raw ?? "") === active;
          }),
    [active, visiblePosts, currentLanguage],
  );

  return (
    <>
      <nav className={styles.filterPanel} aria-label={t.filterLabel}>
        <div className={styles.filterHeader}>
          <Text variant="body-default-s" onBackground="neutral-weak">
            {t.filterLabel}
          </Text>
          <Text className={styles.resultCount} variant="body-default-s">
            {t.results(filtered.length, active === "*" ? t.all : active)}
          </Text>
        </div>
        <Row fillWidth gap="8" wrap horizontal="center">
        {tags.map(({ name: tag, count }) => {
          const displayLabel = tag === "*" ? t.all : tag;

          return (
            <button
              key={tag}
              onClick={() => setActive(tag)}
              className={`${styles.pill} ${active === tag ? styles.pillActive : ""}`}
              aria-pressed={active === tag}
            >
              <span>{displayLabel}</span>
              <span className={styles.pillCount} aria-hidden="true">{count}</span>
              {active === tag && (
                <motion.span
                  className={styles.pillIndicator}
                  layoutId="pill-indicator"
                  transition={{ type: "spring", stiffness: 400, damping: 30 }}
                />
              )}
            </button>
          );
        })}
        </Row>
      </nav>

      {/* ── Animated project list ────────────────────────── */}
      <motion.div className={styles.projectList} layout>
        <AnimatePresence mode="popLayout">
          {filtered.map((post, index) => (
            <motion.div
              key={post.slug}
              layout
              initial={{ opacity: 0, y: 20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.97 }}
              transition={{
                duration: 0.3,
                delay: index * 0.04,
                ease: [0.4, 0, 0.2, 1],
              }}
            >
              <ProjectCard
                priority={index < 2}
                href={localePath(`/work/${post.slug}`)}
                images={post.metadata.images}
                title={post.metadata.title}
                titlePt={post.metadata.title_pt}
                titleEn={post.metadata.title_en}
                description={post.metadata.summary}
                descriptionPt={post.metadata.summary_pt}
                descriptionEn={post.metadata.summary_en}
                hasCaseStudy={post.hasCaseStudy}
                avatars={
                  post.metadata.team?.map((m: { avatar: string }) => ({
                    src: m.avatar,
                  })) || []
                }
                link={post.metadata.link || ""}
                repository={post.metadata.repository}
                tag={
                  currentLanguage === "pt"
                    ? post.metadata.tag_pt || post.metadata.tag
                    : post.metadata.tag_en || post.metadata.tag
                }
              />
            </motion.div>
          ))}
        </AnimatePresence>
      </motion.div>

      {filtered.length === 0 && (
        <Row fillWidth horizontal="center" paddingY="xl">
          <Text variant="body-default-m" onBackground="neutral-weak">
            {t.noProjects}
          </Text>
        </Row>
      )}
    </>
  );
}
