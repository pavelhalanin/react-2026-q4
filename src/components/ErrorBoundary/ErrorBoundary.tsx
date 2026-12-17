import { Component, type ErrorInfo, type ReactNode } from 'react';
import { DangerAlert } from '../Alert/DangerAlert/DangerAlert';
import { ArrowRepeatIcon } from '../../icons/ArrowRepeatIcon';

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
  constructor(props: ErrorBoundaryDto) {
    super(props);

    this.state = {
      errorBoundary: null,
    };
  }

  static getDerivedStateFromError(error: Error): DerivedStateFromErrorDto {
    return { errorBoundary: error.toString() };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
    console.info('Fallback UI (ErrorBoundary):', error, errorInfo);
    this.setState((prevState) => ({
      ...prevState,
      errorBoundary: `${error}`,
    }));
  }

  private handleReset = (): void => {
    this.setState({ errorBoundary: null });
  };

  render(): ReactNode {
    if (this.state.errorBoundary) {
      return (
        <DangerAlert>
          <h2>Fallback UI (ErrorBoundary)</h2>
          {this.state.errorBoundary}
          <div style={{ paddingTop: '8px' }}>
            <button className="btn btn-sm btn-warning" onClick={this.handleReset}>
              <span className="d-flex align-items-center gap-2">
                <ArrowRepeatIcon />
                Try again
              </span>
            </button>
          </div>
        </DangerAlert>
      );
    }

    return this.props.children;
  }
}
