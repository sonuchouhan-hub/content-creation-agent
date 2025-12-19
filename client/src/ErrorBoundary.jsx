import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error("UI Crash:", error, info);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div style={{ padding: 20, color: "#c2185b" }}>
          <h2>⚠️ Something went wrong in rendering</h2>
          <p>The app recovered safely. Please try again.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
