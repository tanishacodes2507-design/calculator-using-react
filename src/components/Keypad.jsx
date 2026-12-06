import React from 'react';
import Button from './Button';
import './Keypad.css';

function Keypad({
  onNumberClick,
  onOperatorClick,
  onDecimalClick,
  onClearClick,
  onDeleteClick,
  onEqualsClick,
}) {
  return (
    <div className="keypad-grid">
      <Button label="C" extraClass="btn-blue btn-span-two" onClick={onClearClick} />
      <Button label="DEL" extraClass="btn-blue" onClick={onDeleteClick} />
      <Button label="÷" extraClass="btn-purple" onClick={onOperatorClick} />

      <Button label="7" onClick={onNumberClick} />
      <Button label="8" onClick={onNumberClick} />
      <Button label="9" onClick={onNumberClick} />
      <Button label="×" extraClass="btn-purple" onClick={onOperatorClick} />

      <Button label="4" onClick={onNumberClick} />
      <Button label="5" onClick={onNumberClick} />
      <Button label="6" onClick={onNumberClick} />
      <Button label="-" extraClass="btn-purple" onClick={onOperatorClick} />

      <Button label="1" onClick={onNumberClick} />
      <Button label="2" onClick={onNumberClick} />
      <Button label="3" onClick={onNumberClick} />
      <Button label="+" extraClass="btn-purple" onClick={onOperatorClick} />

      <Button label="0" extraClass="btn-span-two" onClick={onNumberClick} />
      <Button label="." onClick={onDecimalClick} />
      <Button label="=" extraClass="btn-purple" onClick={onEqualsClick} />
    </div>
  );
}

export default Keypad;
