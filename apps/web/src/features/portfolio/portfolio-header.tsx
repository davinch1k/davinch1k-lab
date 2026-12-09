import classNames from 'classnames';
import { profile } from '../../content/profile';
import styles from './portfolio.module.scss';

export function PortfolioHeader() {
  return (
    <header className={classNames(styles.header)}>
      <a className={classNames(styles.brand)} href="#top">
        {profile.brand}<span>LAB</span>
      </a>
      <nav className={classNames(styles.nav)} aria-label="Main navigation">
        <a href="#lab">Lab</a>
        <a href="#about">About</a>
        <a href={profile.cv}>CV</a>
      </nav>
    </header>
  );
}
