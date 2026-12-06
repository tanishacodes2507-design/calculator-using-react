import React, { useState } from 'react';
import Display from './components/Display';
import Keypad from './components/Keypad';
import { computeResult } from './utils/calculator';
import './App.css';

function App() {
  const [currentValue, setCurrentValue] = useState('0');
  const [previousValue, setPreviousValue] = useState('');
  const [operator, setOperator] = useState(null);
  const [history, setHistory] = useState('');
  const [justEvaluated, setJustEvaluated] = useState(false);

  const isError = currentValue === 'Cannot divide by 0';

  const handleNumberClick = (digit) => {
    if (isError || justEvaluated) {
      setCurrentValue(digit);
      if (justEvaluated) {
        setHistory('');
      }
      setJustEvaluated(false);
      return;
    }

    if (currentValue === '0') {
      setCurrentValue(digit);
    } else {
      setCurrentValue(currentValue + digit);
    }
  };

  const handleDecimalClick = () => {
    if (isError || justEvaluated) {
      setCurrentValue('0.');
      setHistory('');
      setJustEvaluated(false);
      return;
    }

    if (!currentValue.includes('.')) {
      setCurrentValue(currentValue + '.');
    }
  };

  const handleOperatorClick = (nextOperator) => {
    if (isError) {
      return;
    }

    if (justEvaluated) {
      setPreviousValue(currentValue);
      setOperator(nextOperator);
      setHistory(`${currentValue} ${nextOperator}`);
      setCurrentValue('0');
      setJustEvaluated(false);
      return;
    }

    if (operator && previousValue !== '') {
      const result = computeResult(previousValue, currentValue, operator);
      if (result === 'Cannot divide by 0') {
        setCurrentValue(result);
        setPreviousValue('');
        setOperator(null);
        setHistory('');
        return;
      }
      setPreviousValue(result);
      setOperator(nextOperator);
      setHistory(`${result} ${nextOperator}`);
      setCurrentValue('0');
    } else {
      setPreviousValue(currentValue);
      setOperator(nextOperator);
      setHistory(`${currentValue} ${nextOperator}`);
      setCurrentValue('0');
    }
  };

  const handleEqualsClick = () => {
    if (!operator || previousValue === '' || isError) {
      return;
    }

    const result = computeResult(previousValue, currentValue, operator);
    setHistory(`${previousValue} ${operator} ${currentValue} =`);
    setCurrentValue(result);
    setPreviousValue('');
    setOperator(null);
    setJustEvaluated(true);
  };

  const handleClearClick = () => {
    setCurrentValue('0');
    setPreviousValue('');
    setOperator(null);
    setHistory('');
    setJustEvaluated(false);
  };

  const handleDeleteClick = () => {
    if (isError || justEvaluated) {
      handleClearClick();
      return;
    }

    if (currentValue.length > 1) {
      setCurrentValue(currentValue.slice(0, -1));
    } else {
      setCurrentValue('0');
    }
  };

  return (
    <div className="calculator-card">
      <div className="card-header">
        <span className="card-title">Calculator</span>
        <div className="header-dots">
          <span className="dot dot-blue"></span>
          <span className="dot dot-purple"></span>
          <span className="dot dot-grey"></span>
        </div>
      </div>

      <Display history={history} value={currentValue} />

      <Keypad
        onNumberClick={handleNumberClick}
        onOperatorClick={handleOperatorClick}
        onDecimalClick={handleDecimalClick}
        onClearClick={handleClearClick}
        onDeleteClick={handleDeleteClick}
        onEqualsClick={handleEqualsClick}
      />
    </div>
  );
}

export default App;
