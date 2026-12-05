import { Component } from "react";
import StaticFallback from "./StaticFallback";
export default class CanvasErrorBoundary extends Component {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  render() {
    return this.state.failed
      ? this.props.fallback || <StaticFallback />
      : this.props.children;
  }
}
