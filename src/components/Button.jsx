import React from 'react';
import './Button.css';

function Button({ label, extraClass, onClick }) {
  const className = extraClass ? `calc-btn ${extraClass}` : 'calc-btn';

  return (
    <button
      type="button"
      className={className}
      onClick={() => onClick(label)}
    >
      {label}
    </button>
  );
}

export default Button;
