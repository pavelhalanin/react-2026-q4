import { type ReactNode } from 'react';
import { DangerAlert } from '../../Alert/DangerAlert/DangerAlert';
import { InfoAlert } from '../../Alert/InfoAlert/InfoAlert';
import { useTemperatureState } from '../../../state/temperature/TemperatureState';
import { TemperatureCard } from './TemperatureCard/TemperatureCard';

export const TemperatureResult = (): ReactNode => {
  const { temperetureState } = useTemperatureState();

  if (temperetureState.error) {
    return <DangerAlert>{temperetureState.error}</DangerAlert>;
  }

  if (temperetureState.isLoading) {
    return <InfoAlert>Loading...</InfoAlert>;
  }

  if (!temperetureState.data) {
    return null;
  }

  if (!temperetureState.selectedCountry) {
    return null;
  }

  return <TemperatureCard />;
};
