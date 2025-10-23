import React, { useState } from "react";
function ColorPicker() {
  const [color, setColor] = useState("#ffffff");

  function handleColorChange(event) {
    setColor(event.target.value);
  }
  return (
    <div className="color-piker-container">
      <h1>color picker</h1>
      <div className="color-display" style={{ backgroundColor: color }}>
        <p>Selected color:{color}</p>
      </div>
      <label>select a color:</label>
      <input type="color" value={color} onChange={handleColorChange} />
    </div>
  );
}
export default ColorPicker;
