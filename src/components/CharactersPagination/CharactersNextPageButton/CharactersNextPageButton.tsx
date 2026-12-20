import { useNavigate, useParams } from 'react-router-dom';
import { getCurrentPage } from '../../../core/pagination/getCurrentPage';
import { getCharactersHref } from '../../../core/pagination/getCharactersHref';
import { getNextPage } from '../../../core/pagination/getNextPage';

interface CharactersNextPageButtonProps {
  lastPage: number;
}

export const CharactersNextPageButton = (props: CharactersNextPageButtonProps) => {
  const navigate = useNavigate();
  const { page, details } = useParams();

  const lastPage = props.lastPage;
  if (!Number.isInteger(lastPage)) {
    return null;
  }
  if (lastPage < 1) {
    return null;
  }

  const currentPage = getCurrentPage(page);
  const nextPage = getNextPage(currentPage, lastPage);

  return (
    <button
      disabled={currentPage + 1 > lastPage}
      onClick={() => navigate(getCharactersHref(nextPage, Number(details)))}
    >
      Next
    </button>
  );
};
