import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import App from "./App";
import FacebookEmojiCounter from "./Facebookemoji.js";
import ToggleMode from "./ToggleModeComponent.js";
import reportWebVitals from "./reportWebVitals";

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    {/* <App /> */}
    <FacebookEmojiCounter type="Love" />
    <FacebookEmojiCounter type="Like" />
    <FacebookEmojiCounter type="Happy" />
    <ToggleMode />
  </React.StrictMode>
);

// If you want to start measuring performance in your app, pass a function
// to log results (for example: reportWebVitals(console.log))
// or send to an analytics endpoint. Learn more: https://bit.ly/CRA-vitals
reportWebVitals();
