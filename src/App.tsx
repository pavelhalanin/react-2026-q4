import { Search } from './components/Search/Search';
import './App.css';
import ErrorBoundary from './components/ErrorBoundary/ErrorBoundary';
import type { ReactNode } from 'react';
import { TemperatureStateProvider } from './state/temperature/TemperatureState';
import { TemperatureUnitStateProvider } from './state/temperatureUnit/TemperatureUnitState';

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
        <TemperatureUnitStateProvider>
          <Search />
        </TemperatureUnitStateProvider>
      </TemperatureStateProvider>
    </ErrorBoundary>
  );
}
