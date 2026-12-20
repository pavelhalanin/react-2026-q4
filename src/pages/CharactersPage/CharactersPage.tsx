import type { ReactNode } from 'react';
import { Navigate, Outlet, useParams } from 'react-router-dom';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';
import { CharactersPagination } from '../../components/CharactersPagination/CharactersPagination';
import { getCurrentPage } from '../../core/pagination/getCurrentPage';

export const CharactersPage = (): ReactNode => {
  const { page, details } = useParams();

  const currentPage = getCurrentPage(page);

  if (Number(page) !== Number(currentPage)) {
    return <Navigate to={getCharactersHref(currentPage, Number(details))} replace />;
  }

  return (
    <div>
      <div>Characters page</div>
      <div style={{ display: 'flex' }}>
        <div style={{ width: details ? '50%' : '100%' }}>
          <div>
            page=({page}) details=({details})
          </div>
          <CharactersPagination />
        </div>
        <div
          style={{
            display: details ? 'block' : 'none',
            width: details ? '50%' : '0%',
            border: '1px solid red',
          }}
        >
          <Outlet />
        </div>
      </div>
    </div>
  );
};
