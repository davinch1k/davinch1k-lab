import classNames from 'classnames';
import { PortfolioHeader } from '../features/portfolio/portfolio-header';
import { PortfolioIntro } from '../features/portfolio/portfolio-intro';
import { listProjects } from '../features/projects/list-projects.server';
import { ProjectList } from '../features/projects/project-list';
import { profile } from '../content/profile';
import styles from './page.module.scss';

export default async function Index() {
  const projects = await listProjects();

  return (
    <div className={classNames(styles.page)} id="top">
      <div className={classNames(styles.container)}>
        <PortfolioHeader />
        <main>
          <PortfolioIntro project={projects[0]} />
          <section className={classNames(styles.catalog)} id="lab" aria-labelledby="lab-heading">
            <h2 id="lab-heading">Lab index</h2>
            <ProjectList projects={projects} />
          </section>
        </main>
        <footer className={classNames(styles.footer)}>
          <span>{profile.brand} Lab</span>
          <span>{profile.name}</span>
        </footer>
      </div>
    </div>
  );
}
