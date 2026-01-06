import React from 'react';

/**
 * STEP 1: Define an interface for props
 * This tells TypeScript what data the component expects
 */
interface GreetingProps {
  name: string; // name must be a string
}

/**
 * STEP 2: Use the interface to type the props
 */
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Hello, {name}!</div>;
};

export default Greeting;
