import { useReducer } from 'react';

export interface SavedCountry {
  id: string;
  name: string;
  latitude: number;
  longitude: number;
  units: 'metric' | 'imperial';
  weather?: {
    tempC: number;
    code: number;
    fetchedAt: number;
  };
  status: 'idle' | 'loading' | 'success' | 'error';
  error?: string;
}

interface SavedCountryState {
  list: Array<SavedCountry>;
}

type SavedCountriesAction =
  | { type: 'ADD'; payload: SavedCountry }
  | { type: 'REMOVE'; payload: string }
  | { type: 'UPDATE'; payload: SavedCountry }
  | { type: 'REFETCH_START'; payload: string }
  | {
      type: 'REFETCH_SUCCESS';
      payload: { id: string; weather: NonNullable<SavedCountry['weather']> };
    }
  | { type: 'REFETCH_ERROR'; payload: { id: string; error: string } };

const initialState: SavedCountryState = { list: [] };

function savedCountriesReducer(
  state: SavedCountryState,
  action: SavedCountriesAction,
): SavedCountryState {
  switch (action.type) {
    case 'ADD':
      return { ...state, list: [...state.list, action.payload] };

    case 'REMOVE':
      return {
        ...state,
        list: state.list.filter((p) => p.id !== action.payload),
      };

    case 'UPDATE':
      return {
        ...state,
        list: state.list.map((p) => (p.id === action.payload.id ? action.payload : p)),
      };

    case 'REFETCH_START':
      return {
        ...state,
        list: state.list.map((p) =>
          p.id === action.payload ? { ...p, status: 'loading', error: undefined } : p,
        ),
      };

    case 'REFETCH_SUCCESS':
      return {
        ...state,
        list: state.list.map((p) =>
          p.id === action.payload.id
            ? { ...p, status: 'success', weather: action.payload.weather, error: undefined }
            : p,
        ),
      };

    case 'REFETCH_ERROR':
      return {
        ...state,
        list: state.list.map((p) =>
          p.id === action.payload.id ? { ...p, status: 'error', error: action.payload.error } : p,
        ),
      };

    default:
      return state;
  }
}

interface SavedCountriesDto {
  savedCountries: Array<SavedCountry>;
  saveCountry: (data: Omit<SavedCountry, 'id'>) => void;
  removeSavedCountry: (id: string) => void;
  refetchStart: (id: string) => void;
  refetchSuccess: (id: string, weather: NonNullable<SavedCountry['weather']>) => void;
  refetchError: (id: string, error: string) => void;
}

export function useSavedCountries(): SavedCountriesDto {
  const [state, dispatch] = useReducer(savedCountriesReducer, initialState);

  const saveCountry = (data: Omit<SavedCountry, 'id'>): void => {
    const point: SavedCountry = { ...data, id: crypto.randomUUID() };
    dispatch({ type: 'ADD', payload: point });
  };

  const removeSavedCountry = (id: string): void => {
    dispatch({ type: 'REMOVE', payload: id });
  };

  const refetchStart = (id: string): void => {
    dispatch({ type: 'REFETCH_START', payload: id });
  };

  const refetchSuccess = (id: string, weather: NonNullable<SavedCountry['weather']>): void => {
    dispatch({ type: 'REFETCH_SUCCESS', payload: { id, weather } });
  };

  const refetchError = (id: string, error: string): void => {
    dispatch({ type: 'REFETCH_ERROR', payload: { id, error } });
  };
  return {
    savedCountries: state.list,
    saveCountry,
    removeSavedCountry,
    refetchStart,
    refetchSuccess,
    refetchError,
  };
}
