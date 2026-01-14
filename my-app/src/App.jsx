import React, { Component } from "react";

class App extends Component {
  state = {
    good: 0,
    neutral: 0,
    bad: 0,
  };

  handleLeaveFeedback = (type) => {
    this.setState((prev) => ({ [type]: prev[type] + 1 }));
  };

  render() {
    const { good, neutral, bad } = this.state;
    const total = good + neutral + bad;
    const positivePercentage = total === 0 ? 0 : Math.round((good / total) * 100);

    return (
      <div style={{ padding: "20px", fontFamily: "Arial" }}>
        <h2>Залиште свій відгук</h2>

       
        <div style={{ marginBottom: "20px" }}>
          <button onClick={() => this.handleLeaveFeedback("good")} style={{ marginRight: 10 }}>Good</button>
          <button onClick={() => this.handleLeaveFeedback("neutral")} style={{ marginRight: 10 }}>Neutral</button>
          <button onClick={() => this.handleLeaveFeedback("bad")}>Bad</button>
        </div>

     
        {total === 0 ? (
          <p>Відгуків поки немає</p>
        ) : (
          <div>
            <p>Good: {good}</p>
            <p>Neutral: {neutral}</p>
            <p>Bad: {bad}</p>
            <p>Total: {total}</p>
            <p>Positive feedback: {positivePercentage}%</p>
          </div>
        )}
      </div>
    );
  }
}

export default App;
