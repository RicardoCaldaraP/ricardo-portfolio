import { Component, type ReactNode, type ErrorInfo } from 'react';

interface Props {
  children: ReactNode;
}

interface State {
  error: Error | null;
  info: ErrorInfo | null;
}

export class ErrorBoundary extends Component<Props, State> {
  state: State = { error: null, info: null };

  static getDerivedStateFromError(error: Error): State {
    return { error, info: null };
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    console.error('[ErrorBoundary]', error);
    console.error('[ErrorBoundary stack]', info.componentStack);
    this.setState({ error, info });
  }

  render() {
    if (this.state.error) {
      return (
        <div
          style={{
            padding: 32,
            fontFamily: 'ui-monospace, monospace',
            background: '#faf6ea',
            color: '#141210',
            minHeight: '100vh',
          }}
        >
          <h1 style={{ fontSize: 22, marginBottom: 12 }}>Runtime error</h1>
          <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12 }}>
            {String(this.state.error?.stack ?? this.state.error?.message ?? this.state.error)}
          </pre>
          {this.state.info?.componentStack && (
            <pre style={{ whiteSpace: 'pre-wrap', fontSize: 12, marginTop: 16, opacity: 0.7 }}>
              {this.state.info.componentStack}
            </pre>
          )}
        </div>
      );
    }
    return this.props.children;
  }
}
