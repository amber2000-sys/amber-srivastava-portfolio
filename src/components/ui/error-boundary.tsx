import { Component, type ErrorInfo, type ReactNode } from 'react'

interface Props {
  children: ReactNode
  fallback: ReactNode
  onError?: () => void
}

interface State {
  hasError: boolean
}

/**
 * Isolates a subtree so a third-party render failure (blocked CDN, missing
 * WebGL, failed asset fetch) degrades to a fallback instead of unmounting the
 * whole page.
 */
export class ErrorBoundary extends Component<Props, State> {
  state: State = { hasError: false }

  static getDerivedStateFromError(): State {
    return { hasError: true }
  }

  componentDidCatch(error: Error, info: ErrorInfo) {
    if (import.meta.env.DEV) console.warn('[ErrorBoundary]', error.message, info.componentStack)
    this.props.onError?.()
  }

  render() {
    return this.state.hasError ? this.props.fallback : this.props.children
  }
}
