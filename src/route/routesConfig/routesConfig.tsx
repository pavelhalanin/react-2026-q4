import { createRoutesFromElements, Navigate, Route } from 'react-router-dom';
import RootOutletLayout from '../outlet/RootOutletLayout/RootOutletLayout';
import { AboutPage } from '../../pages/Error404Page/Error404Page';
import { Error404Page } from '../../pages/AboutPage/AboutPage';
import { CharactersPage } from '../../pages/CharactersPage/CharactersPage';
import CharacterDetailsOutletLayout from '../outlet/CharacterDetailsOutletLayout/CharacterDetailsOutletLayout';

export const routesConfig = createRoutesFromElements(
  <Route path="/" element={<RootOutletLayout />}>
    <Route path="/" element={<Navigate to={'/characters/1'} replace />} />
    <Route path="/characters" element={<Navigate to={'/characters/1'} replace />} />
    <Route path="/characters/:page" element={<CharactersPage />}>
      <Route path="/characters/:page/:details" element={<CharacterDetailsOutletLayout />} />
    </Route>
    <Route path="/about" element={<AboutPage />} />
    <Route path="*" element={<Error404Page />} />
  </Route>,
);
