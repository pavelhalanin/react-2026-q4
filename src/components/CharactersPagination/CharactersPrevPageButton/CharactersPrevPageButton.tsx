import { useNavigate, useParams } from 'react-router-dom';
import { getPrevPage } from '../../../core/pagination/getPrevPage';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../../core/pagination/getCharactersHref';

export const CharactersPrevPageButton = () => {
  const navigate = useNavigate();
  const { page, details } = useParams();
  const currentPage = getCurrentPage(page);
  const prevPage = getPrevPage(currentPage);

  return (
    <button
      disabled={currentPage - 1 < 1}
      onClick={() => navigate(getCharactersHref(prevPage, Number(details)))}
    >
      Prev
    </button>
  );
};
