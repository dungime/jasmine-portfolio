"use client";

import Image from "next/image";
import Link from "next/link";
import styles from "./Projects.module.scss";
import { getFeaturedProjects, useContent } from "@/content";
import { ArrowUpRightIcon, icons, techLogos, techIcons } from "@/components/icons";
import { withBasePath } from "@/lib/base-path";

export function Projects() {
  const { projects } = useContent();
  const featuredProjects = getFeaturedProjects(projects.items);

  return (
    <section id="projects" className={styles.section}>
      <div className={styles.header}>
        <div>
          <span className={styles.badge}>{projects.badge}</span>
          <div>
            <h2 className={styles.heading}>
              <span className={styles.headingHighlight}>{projects.heading}</span>
            </h2>
          </div>
        </div>
        <p className={styles.subheading}>{projects.subheading}</p>
      </div>

      <div className={styles.grid}>
        {featuredProjects.map((project) => (
          <Link key={project.id} href={`/projects/${project.id}`} className={styles.card}>
            <div className={styles.thumb}>
              {project.thumbnail && (
                <Image
                  src={withBasePath(project.thumbnail)}
                  alt={project.title}
                  fill
                  sizes="(max-width: 760px) 100vw, 50vw"
                  style={{
                    objectFit: "cover",
                    objectPosition: "thumbnailPosition" in project ? project.thumbnailPosition : "center",
                  }}
                />
              )}
            </div>
            <div className={styles.body}>
              {project.status && <p className={styles.status}>{project.status}</p>}
              {project.cardEyebrow && <p className={styles.cardEyebrow}>{project.cardEyebrow}</p>}
              <div className={styles.titleRow}>
                <h3 className={styles.title}>{project.title}</h3>
                <span className={styles.arrow}>
                  <ArrowUpRightIcon />
                </span>
              </div>
              <p className={styles.description}>{project.description}</p>
              <div className={styles.tags}>
                {project.tags.map((tag) => {
                  const logoSrc = techLogos[tag.toLowerCase()];
                  const iconName = techIcons[tag.toLowerCase()];
                  return (
                    <span key={tag} className={styles.tag}>
                      {logoSrc ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img src={logoSrc} alt="" className={styles.tagLogo} />
                      ) : (
                        iconName && <span className={styles.tagLogo}>{icons[iconName]}</span>
                      )}
                      {tag}
                    </span>
                  );
                })}
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
