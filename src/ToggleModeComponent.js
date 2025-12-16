import "./App.css";
import "./index.css"
import React from "react";
import Like from "./like.jpg";
import Love from "./love.jpg";
import Happy from "./laugh.jpg";
class ToggleMode extends React.Component {
  // constructore
  constructor(props) {
    super(props);
    this.state = { pic: Happy };
    this.Toggle_Mode = this.Toggle_Mode.bind(this);
  }
  Toggle_Mode() {
    this.setState((prevState) => {
      if (prevState.pic === Like) {
        this.mode = "Happy";
        return { pic: Happy };
      } else if (prevState.pic === Happy) {
        this.mode = "Like";
        return { pic: Like };
      }
    });
  }

  render() {
    return (
      <div className="main-container">
        <h5>This is output of Task 2 {this.mode}</h5>
        <button onClick={this.Toggle_Mode}>
          <img className="toggleImg" src={this.state.pic} alt=" " />
        </button>
      </div>
    );
  }
}
export default ToggleMode;
