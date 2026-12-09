import React, { Component } from 'react';
import calculation from './Calcfunction';
import './App.css';

class App extends Component {
  state = {
    a: '',
    b: '',
    typeOfAction: '',
    result: 0
  }

  handleAChange = (event) => {
    this.setState({
      a: event.target.value
    });
  }

  handleBChange = (event) => {
    this.setState({
      b: event.target.value
    });
  }

  handleOperation = (operation) => {
    this.setState({
      typeOfAction: operation
    });
  }

  calculateResult = () => {
    const result = calculation(
      this.state.a,
      this.state.b,
      this.state.typeOfAction
    );

    this.setState({
      result: result
    });
  }

  render() {
    return (
      <div className="calculator">
        <h1>Calculator</h1>

        <p>a =</p>
        <input
          type="number"
          value={this.state.a}
          onChange={this.handleAChange}
        />

        <div className="operations">
          <button
            type="button"
            className={`operation ${this.state.typeOfAction === '-' ? 'active' : ''}`}
            onClick={() => this.handleOperation('-')}
          >
            -
          </button>
          <button
            type="button"
            className={`operation ${this.state.typeOfAction === '+' ? 'active' : ''}`}
            onClick={() => this.handleOperation('+')}
          >
            +
          </button>
          <button
            type="button"
            className={`operation ${this.state.typeOfAction === '*' ? 'active' : ''}`}
            onClick={() => this.handleOperation('*')}
          >
            *
          </button>
          <button
            type="button"
            className={`operation ${this.state.typeOfAction === '/' ? 'active' : ''}`}
            onClick={() => this.handleOperation('/')}
          >
            /
          </button>
        </div>

        <p>b =</p>
        <input
          type="number"
          value={this.state.b}
          onChange={this.handleBChange}
        />

        <button type="button" className="btn-equals" onClick={this.calculateResult}>
          =
        </button>
        <p className="result">{this.state.result}</p>
      </div>
    );
  }
}

export default App;
