import { useNavigate, useParams } from 'react-router-dom';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../../core/pagination/getCharactersHref';

export const CharacterCloseDetailsButton = () => {
  const navigate = useNavigate();
  const { page } = useParams();

  const currentPage = getCurrentPage(page);

  return (
    <div style={{ textAlign: 'right' }}>
      <button
        className="btn btn-sm btn-danger"
        onClick={() => navigate(getCharactersHref(currentPage))}
      >
        x
      </button>
    </div>
  );
};
