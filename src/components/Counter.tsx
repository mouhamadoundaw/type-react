import React, { Component } from "react";

// Interface pour les props (aucune prop ici)
interface CounterProps {}

// Interface pour l'état
interface CounterState {
  count: number;
}

// Composant classe typé
class Counter extends Component<CounterProps, CounterState> {
  state: CounterState = {
    count: 0,
  };

  // Méthode pour incrémenter le compteur
  increment = () => {
    this.setState({ count: this.state.count + 1 });
  };

  render() {
    return (
      <div>
        <p>Compte : {this.state.count}</p>
        <button onClick={this.increment}>Incrément</button>
      </div>
    );
  }
}

export default Counter;
