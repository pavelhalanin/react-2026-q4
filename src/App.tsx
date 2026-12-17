import { Search } from './components/Search/Search';
import './App.css';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import type { ReactNode } from 'react';
import { TemperatureStateProvider } from './state/temperature/TemperatureState';
import { UnitStateProvider } from './state/unit/useUnitState';
import { SavedLocationStateProvider } from './state/savedLocation/savedLocation';
import { SearchStateProvider } from './state/search/useSearchState';

/**
 * Placeholder starting point.
 *
 * This is a coaching starter, not a finished app. Do NOT ask the AI to fill in
 * the whole Weather Dashboard here — read TASK.md, plan the approach with your
 * assistant, and build it in small, understood steps. Replace this component as
 * you go, and record each decision in CHANGELOG.md.
 */
export function App(): ReactNode {
  return (
    <ErrorBoundary>
      <TemperatureStateProvider>
        <UnitStateProvider>
          <SavedLocationStateProvider>
            <SearchStateProvider>
              <Search />
            </SearchStateProvider>
          </SavedLocationStateProvider>
        </UnitStateProvider>
      </TemperatureStateProvider>
    </ErrorBoundary>
  );
}
