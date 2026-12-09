import classNames from 'classnames';
import type { ProjectSummary } from './project-summary';
import styles from './project-list.module.scss';

export function ProjectCard({
  project,
  position,
}: {
  project: ProjectSummary;
  position: number;
}) {
  const { title, description, url } = project;

  return (
    <article className={classNames(styles.row)}>
      <span className={classNames(styles.position)} aria-hidden="true">
        {String(position).padStart(2, '0')}
      </span>
      <h3 className={classNames(styles.title)}>{url ? <a href={url}>{title}</a> : title}</h3>
      <p className={classNames(styles.summary)}>{description}</p>
    </article>
  );
}
