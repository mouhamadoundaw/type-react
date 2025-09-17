import React from "react";

// Interface pour les props
interface GreetingProps {
  name: string;
}

// Composant fonctionnel typé
const Greeting: React.FC<GreetingProps> = ({ name }) => {
  return <div>Bonjour, {name}!</div>;
};

export default Greeting;
