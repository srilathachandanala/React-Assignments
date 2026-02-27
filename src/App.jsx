import React, { Component } from 'react';
 
class App extends Component {
  constructor(props) {
    super(props);
 
    // Initial state
    this.state = {
      counter: 0
    };
  }
 
  // Increment handler
  incrementCounter = () => {
    this.setState({
      counter: this.state.counter + 1
    });
  };
 
  // Decrement handler
  decrementCounter = () => {
    this.setState({
      counter: this.state.counter - 1
    });
  };
 
  render() {
    return (
      <div style={styles.container}>
        <h1>Counter Application</h1>
 
        <h2>Counter Value: {this.state.counter}</h2>
 
        <button style={styles.button} onClick={this.incrementCounter}>
          Increment Counter
        </button>
 
        <button style={styles.button} onClick={this.decrementCounter}>
          Decrement Counter
        </button>
      </div>
    );
  }
}
 
// Inline styling (optional)
const styles = {
  container: {
    textAlign: 'center',
    marginTop: '100px',
    fontFamily: 'Arial'
  },
  button: {
    margin: '10px',
    padding: '10px 20px',
    fontSize: '16px',
    cursor: 'pointer'
  }
};
 
export default App;