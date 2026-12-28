import ImFineSvg from '@/icons/im-fine.svg';
import styles from '@/pages/about/about-page.module.css';

export const AboutPage = () => {
  return (
    <div>
      <div className={styles.title}>About page</div>
      <div className={styles.image_block}>
        <img src={ImFineSvg} alt="" />
      </div>
      <div className={styles.content}>
        <p>
          {`This project was built as part of the RS School React course - a free, community-driven
          program for learning modern React development.`}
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
