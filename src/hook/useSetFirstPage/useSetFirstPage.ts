import { useNavigate, useParams } from 'react-router-dom';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';

interface useSetFirstPageReturn {
  setFirstPage: () => void;
}

export const useSetFirstPage = (): useSetFirstPageReturn => {
  const navigate = useNavigate();
  const { details } = useParams();

  const setFirstPage = () => {
    navigate(getCharactersHref(1, Number(details)));
  };

  return { setFirstPage };
};
