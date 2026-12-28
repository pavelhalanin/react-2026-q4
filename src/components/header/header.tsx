import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import styles from '@/components/header/header.module.css';
import { ThemeToggle } from '../theme-toggle/theme-toggle';

const menu = [
  { title: 'About', href: '/about' },
  { title: 'Products', href: '/products' },
  { title: 'Cart', href: '/cart' },
  { title: '404', href: '/404' },
];

export const Header = (): ReactNode => {
  return (
    <header>
      <nav className={styles.wrapper}>
        <ul className={styles.navigation}>
          {menu.map((e) => {
            return (
              <li key={e.href}>
                <NavLink to={e.href} className={({ isActive }) => (isActive ? styles.active : '')}>
                  {e.title}
                </NavLink>
              </li>
            );
          })}
        </ul>
        <ThemeToggle />
      </nav>
    </header>
  );
};
