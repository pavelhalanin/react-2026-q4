import type { ReactNode } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from '../../../components/Header/Header';

export default function RootOutletLayout(): ReactNode {
  return (
    <>
      <Header />
      <Outlet />
    </>
  );
}
