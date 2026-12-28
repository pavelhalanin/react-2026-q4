import { Link } from 'react-router-dom';

import { CartSvg } from '@/icons/cart-svg';
import styles from '@/pages/not-found/not-found-page.module.css';

export const NotFoundPage = () => {
  return (
    <div>
      <div className={styles.title}>Error 404</div>
      <div className={styles.svg_block}>
        <CartSvg />
      </div>
      <div className={styles.content}>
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
        <div className={styles.button_block}>
          <Link to="/products" className="btn btn-sm btn-primary">
            Go to the products page
          </Link>
        </div>
      </div>
    </div>
  );
};
