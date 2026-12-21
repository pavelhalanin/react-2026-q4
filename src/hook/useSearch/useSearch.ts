import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { getCharactersHref } from '../../core/pagination/getCharactersHref';

export interface useSearchReturn {
  search: string;
  setSearch: (newValue: string) => void;
}

export const useSearch = (): useSearchReturn => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { details } = useParams();

  const setSearch = (newValue: string) => {
    navigate(getCharactersHref({ page: 1, details: Number(details), search: newValue }));
  };

  const search = searchParams.get('search') ?? '';

  return { search, setSearch };
};
