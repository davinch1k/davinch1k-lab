import classNames from 'classnames';
import Image from 'next/image';
import { profile } from '../../content/profile';
import type { ProjectSummary } from '../projects/project-summary';
import styles from './portfolio.module.scss';

export function PortfolioIntro({ project }: { project?: ProjectSummary }) {
  return (
    <div className={classNames(styles.intro)}>
      <section className={classNames(styles.about)} id="about" aria-labelledby="about-heading">
        <p className={classNames(styles.role)}>{profile.role}</p>
        <h1 id="about-heading">{profile.firstName}{' '}<span>{profile.lastName}</span></h1>
        <p className={classNames(styles.bio)}>{profile.intro}</p>
        <div className={classNames(styles.socials)}>
          <a href={profile.github} target="_blank" rel="noopener noreferrer">GitHub</a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer">LinkedIn</a>
        </div>
      </section>
      {project && (
        <aside className={classNames(styles.featured)} aria-labelledby="featured-heading">
          <p className={classNames(styles.label)}>Currently building</p>
          <div className={classNames(styles.registration)} aria-hidden="true">
            <Image className={classNames(styles.markerStart)} src="/register-point.svg" width={7} height={7} alt="" />
            <Image className={classNames(styles.markerEnd)} src="/register-point.svg" width={7} height={7} alt="" />
            <span>01</span>
          </div>
          <h2 id="featured-heading">{project.title}</h2>
          <p className={classNames(styles.featuredSummary)}>I’m designing the first index for my projects.</p>
          <a className={classNames(styles.catalogLink)} href="#lab">See what I’m building ↓</a>
        </aside>
      )}
      {project && (
        <div className={classNames(styles.connector)} aria-hidden="true">
          <Image src="/index-point.svg" width={8} height={8} alt="" />
        </div>
      )}
    </div>
  );
}
