import { useState, type ReactNode } from 'react';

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
      Generate error boundary
    </button>
  );
}
