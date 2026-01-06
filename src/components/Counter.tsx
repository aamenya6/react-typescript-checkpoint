import { Component } from "react";

/**
 * STEP 1: Define the shape of the state
 */

interface CounterState {
  count: number;
}

/**
 * STEP 2: Provide types to the Component
 * - First generic: Props (empty object here)
 * - Second generic: State
 */

class Counter extends Component<{}, CounterState> {
  /**
   * STEP 3: Initialize state with the correct type
   */
  state: CounterState = {
    count: 0,
  };

  /**
   * STEP 4: Class methods automatically infer return type as void
   */
  increment = (): void => {
    this.setState({ count: this.state.count + 1 });
  };

  /**
   * STEP 5: Render method returns JSX.Element
   */
  render() {
    return (
      <div>
        <p>Count: {this.state.count}</p>
        <button onClick={this.increment}>Increment</button>
      </div>
    );
  }
}

export default Counter;
