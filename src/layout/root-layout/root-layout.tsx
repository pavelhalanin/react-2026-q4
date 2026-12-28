import { Outlet, useLocation } from 'react-router-dom';

import { Header } from '@/components/header/header';
import { ProductStatistics } from '@/components/products/product-statistics/product-statistics';
import styles from '@/layout/root-layout/root-layout.module.css';

export const RootLayout = () => {
  const location = useLocation();
  const showFooter =
    location.pathname.startsWith('/products') || location.pathname.startsWith('/cart');

  return (
    <div className={styles.wrapper}>
      <header className="content">
        <Header />
      </header>
      <main>
        <Outlet />
      </main>
      {showFooter && (
        <footer className="content">
          <ProductStatistics />
        </footer>
      )}
    </div>
  );
};
