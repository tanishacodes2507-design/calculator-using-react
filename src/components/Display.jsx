import React from 'react';
import './Display.css';

function Display({ history, value }) {
  return (
    <div className="display-screen">
      <div className="display-history">{history}</div>
      <div className="display-value">{value}</div>
    </div>
  );
}

export default Display;
