import type { ReactNode } from 'react';
import styles from './AboutPage.module.css';
import ImFineSvg from '../../icons/im-fine.svg';

export const AboutPage = (): ReactNode => {
  return (
    <div>
      <div className={styles.about_page__title}>About page</div>
      <div className={styles.about_page__image_block}>
        <img src={ImFineSvg} alt="" />
      </div>
      <div className={styles.about_page__content}>
        <p>
          This project was built as part of the RS School React course — a free, community-driven
          program for learning modern React development.
        </p>
        <p>
          {`The app lets you explore characters from the Rick and Morty universe: browse the list,
          search, filter, and open detailed character pages. It's powered by the Rick and Morty API
          and built with React, TypeScript, React Router, GraphQL and Vite.`}
        </p>
        <p>
          {`Author: Pavel Galanin `}
          <a target="_blank" rel="noreferrer" href="https://github.com/pavelhalanin/">
            {`(GitHub: pavelhalanin)`}
          </a>
        </p>
        <p>
          {`Course: `}
          <a target="_blank" rel="noreferrer" href="https://rs.school/courses/reactjs">
            {`RS School React`}
          </a>
          {` - React 2026 Q4, started December 07, 2026`}
        </p>
      </div>
    </div>
  );
};
