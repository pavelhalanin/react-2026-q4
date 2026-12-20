/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Character Catalog here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
import type { ReactNode } from 'react';
import './App.css';
import { CharactersStateProvider } from './state/characters/useCharactersState';
import { HashRouter, Navigate, Route, Routes } from 'react-router-dom';
import RootOutletLayout from './route/outlet/RootOutletLayout/RootOutletLayout';
import { CharactersPage } from './pages/CharactersPage/CharactersPage';
import CharacterDetailsOutletLayout from './route/outlet/CharacterDetailsOutletLayout/CharacterDetailsOutletLayout';
import { AboutPage } from './pages/AboutPage/AboutPage';
import { Error404Page } from './pages/Error404Page/Error404Page';
import { CharacterStateProvider } from './state/character/useCharacterState';

export const App = (): ReactNode => {
  return (
    <CharactersStateProvider>
      <CharacterStateProvider>
        <HashRouter>
          <Routes>
            <Route path="/" element={<RootOutletLayout />}>
              <Route path="/" element={<Navigate to={'/characters/1'} replace />} />
              <Route path="/characters" element={<Navigate to={'/characters/1'} replace />} />
              <Route path="/characters/:page" element={<CharactersPage />}>
                <Route
                  path="/characters/:page/:details"
                  element={<CharacterDetailsOutletLayout />}
                />
              </Route>
              <Route path="/about" element={<AboutPage />} />
              <Route path="*" element={<Error404Page />} />
            </Route>
          </Routes>
        </HashRouter>
      </CharacterStateProvider>
    </CharactersStateProvider>
  );
};
