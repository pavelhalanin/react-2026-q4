import type { ReactNode } from 'react';
import { useUnitState } from '../../state/unit/useUnitState';

export const UnitSelect = (): ReactNode => {
  const { unitState, setUnitState } = useUnitState();

  const onChangeUnit = (value: string): void => {
    if (value === 'imperial') {
      setUnitState('imperial');
      return;
    }

    setUnitState('metric');
  };

  return (
    <>
      Selected unit: {unitState}
      <select onChange={(e) => onChangeUnit(e.target.value)}>
        <option value="metric">metric</option>
        <option value="imperial">imperial</option>
      </select>
    </>
  );
};
