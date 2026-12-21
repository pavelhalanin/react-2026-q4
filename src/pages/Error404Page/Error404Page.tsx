import type { ReactNode } from 'react';
import { RickSvg } from '../../icons/RickSvg';
import { MortySvg } from '../../icons/MortySvg';
import styles from './Error404Page.module.css';
import { Link } from 'react-router-dom';

export const Error404Page = (): ReactNode => {
  return (
    <div>
      <div className={styles.error_404__title}>Error 404 page</div>
      <div className={styles.error_404__image_blockError404Page}>
        <RickSvg />
        <MortySvg />
      </div>
      <div className={styles.error_404__content}>
        <h2>Something went wrong...</h2>
        <p>
          Welcome to the 404 page! You are here because you entered the address of a page that no
          longer exists.
        </p>
        <p>Most likely, this happened for one of the following reasons:</p>
        <ul>
          <li>The page was deleted (due to the information becoming outdated);</li>
          <li>The page was moved to another location;</li>
          <li>
            Perhaps a letter was missed when entering the address (actually, this happens to us all
            the time);
          </li>
          <li>You just enjoy exploring 404 pages.</li>
        </ul>
        <p>No worries — to continue working, you can:</p>
        <div className={styles.error_404__center_button}>
          <Link to="/characters" className="btn btn-sm btn-primary">
            Go to the character page
          </Link>
        </div>
      </div>
    </div>
  );
};
