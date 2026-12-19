import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

const menu = [
  { title: 'Home', href: '/' },
  { title: 'About', href: '/about' },
  { title: 'Characters', href: '/characters' },
  { title: '404', href: '/404' },
];

export const Header = (): ReactNode => {
  return (
    <header>
      <nav>
        <ul>
          {menu.map((e) => {
            return (
              <li key={e.href}>
                <Link to={e.href}>{e.title}</Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
};
