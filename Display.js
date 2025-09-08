import React from "react";

// nhận props từ App
function Display(props) {
  return (
    <h2>Giá trị hiện tại: {props.number}</h2>
  );
}

export default Display;
