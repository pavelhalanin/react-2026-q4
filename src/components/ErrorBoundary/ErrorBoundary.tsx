import { Component, type ErrorInfo, type ReactNode } from 'react';

interface ErrorBoundaryDto {
  children: ReactNode;
}

interface ErrorBoundaryStateDto {
  errorBoundary: null | string;
}

interface DerivedStateFromErrorDto {
  errorBoundary: string;
}

export default class ErrorBoundary extends Component<ErrorBoundaryDto, ErrorBoundaryStateDto> {
  constructor(_props: ErrorBoundaryDto) {
    super(_props);
    throw new Error('Not implemented');
  }

  static getDerivedStateFromError(_error: Error): DerivedStateFromErrorDto {
    throw new Error('Not implemented');
  }

  componentDidCatch(_error: Error, _errorInfo: ErrorInfo): void {
    throw new Error('Not implemented');
  }

  render(): ReactNode {
    throw new Error('Not implemented');
  }
}
