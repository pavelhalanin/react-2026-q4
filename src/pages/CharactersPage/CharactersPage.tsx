import type { ReactNode } from 'react';
import { Link, Outlet, useParams } from 'react-router-dom';
import { getPaginationArray } from '../../core/pagination/getPaginationArray';

export const CharactersPage = (): ReactNode => {
  const { page, details } = useParams();

  return (
    <div>
      <div>Characters page</div>
      <div style={{ display: 'flex' }}>
        <div style={{ width: details ? '50%' : '100%' }}>
          <div>
            page=({page}) details=({details})
          </div>
          {getPaginationArray(42, Number(page)).map((e) => {
            return (
              <div key={e}>
                <Link to={`/characters/${e}`}>{e}</Link>
              </div>
            );
          })}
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
