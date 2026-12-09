import classNames from 'classnames';
import { ProjectCard } from './project-card';
import type { ProjectSummary } from './project-summary';
import styles from './project-list.module.scss';

export function ProjectList({ projects }: { projects: ProjectSummary[] }) {
  return (
    <ol className={classNames(styles.list)} role="list">
      {projects.map((project, index) => (
        <li key={project.id}>
          <ProjectCard project={project} position={index + 1} />
        </li>
      ))}
    </ol>
  );
}
