import "./App.css";
import "./index.css";
import React from "react";

import Like from "./like.jpg";
import Love from "./love.jpg";
import Happy from "./laugh.jpg";

class FacebookEmojiCounter extends React.Component {
  // constructor
  constructor(props) {
    super(props);

    this.state = { number: 0 };
    this.increment = this.increment.bind(this);

    this.pic = null;

    if (this.props.type === "Love") this.pic = Love;
    else if (this.props.type === "Like") this.pic = Like;
    else if (this.props.type === "Happy") this.pic = Happy;
  }

  // handler
  increment() {
    this.setState((prevState) => ({
      number: prevState.number + 1,
    }));
  }

  render() {
    return (
      <div className="main-container">
        <h5>
          It is {this.state.number} {this.props.type}
        </h5>

        <button onClick={this.increment}>
          <img className="toggleImg" src={this.pic} alt={this.props.type} />
          <b>{this.state.number}</b>
        </button>
      </div>
    );
  }
}

export default FacebookEmojiCounter;
