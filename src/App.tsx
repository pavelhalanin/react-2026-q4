import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';

import { ThemeContextProvider } from '@/context/theme/theme-context-provider';
import { RootLayout } from '@/layout/root-layout/root-layout';
import { AboutPage } from '@/pages/about/about-page';
import { CartPage } from '@/pages/cart/cart-page';
import { NotFoundPage } from '@/pages/not-found/not-found-page';
import { ProductsPage } from '@/pages/products/products-page';
import '@/App.css';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to build the
 * whole Mini-shop here — read docs/TASK.md, plan the approach with your assistant, and
 * build it in small, understood steps. Replace this component as you go, and
 * record each decision in CHANGELOG.md.
 */
export function App() {
  return (
    <ThemeContextProvider>
      <HashRouter>
        <Routes>
          <Route path="/" element={<RootLayout />}>
            <Route path="/" element={<Navigate to="/products" replace />} />
            <Route path="/about" element={<AboutPage />} />
            <Route path="/products" element={<ProductsPage />} />
            <Route path="/cart" element={<CartPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Route>
        </Routes>
      </HashRouter>
    </ThemeContextProvider>
  );
}
