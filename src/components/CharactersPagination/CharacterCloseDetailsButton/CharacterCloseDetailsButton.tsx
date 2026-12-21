import { useNavigate, useParams } from 'react-router-dom';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../../core/pagination/getCharactersHref';
import { useSearch } from '../../../hook/useSearch/useSearch';

export const CharacterCloseDetailsButton = () => {
  const navigate = useNavigate();
  const { page } = useParams();
  const { search } = useSearch();

  const currentPage = getCurrentPage(page);

  return (
    <div style={{ textAlign: 'right' }}>
      <button
        className="btn btn-sm btn-danger"
        onClick={() => navigate(getCharactersHref({ page: currentPage, search }))}
      >
        x
      </button>
    </div>
  );
};
