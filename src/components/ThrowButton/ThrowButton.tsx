import { useState, type ReactNode } from 'react';
import { RadioactiveIcon } from '../../icons/RadioactiveIcon';

export default function ThrowButton(): ReactNode {
  const [isThrow, setIsThrow] = useState<boolean>(false);

  const generateErrorBoundary = (): void => {
    setIsThrow(() => true);
  };

  if (isThrow) {
    throw new Error('You are triggered custom error boundary');
  }

  return (
    <button className="btn btn-danger" onClick={() => generateErrorBoundary()}>
      <span className="d-flex align-items-center gap-2">
        <RadioactiveIcon />
        Generate error boundary
      </span>
    </button>
  );
}
