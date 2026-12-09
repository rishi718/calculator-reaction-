import { useState } from "react";
import Display from "./components/Display";
import Keypad from "./components/Keypad";
import { computeResult } from "./utils/calculator";
import "./App.css";

const DIVIDE_ERROR = "Cannot divide by 0";

function App() {
  // Number currently shown on the main line (always a string)
  const [value, setValue] = useState("0");
  // First number saved when an operator is pressed
  const [storedValue, setStoredValue] = useState(null);
  // Operator waiting to be used (+, -, ×, ÷)
  const [operator, setOperator] = useState(null);
  // Top line text, e.g. "45 + 5 ="
  const [history, setHistory] = useState("");
  // True right after an operator is pressed: next digit starts a new number
  const [waitingForSecond, setWaitingForSecond] = useState(false);
  // True right after = is pressed: next digit overwrites the result
  const [justCalculated, setJustCalculated] = useState(false);

  function resetAll() {
    setValue("0");
    setStoredValue(null);
    setOperator(null);
    setHistory("");
    setWaitingForSecond(false);
    setJustCalculated(false);
  }

  function showError() {
    setValue(DIVIDE_ERROR);
    setStoredValue(null);
    setOperator(null);
    setHistory("");
    setWaitingForSecond(false);
    setJustCalculated(false);
  }

  function handleNumber(digit) {
    if (justCalculated || waitingForSecond || value === DIVIDE_ERROR) {
      setValue(digit);
      setJustCalculated(false);
      setWaitingForSecond(false);
      if (justCalculated) {
        setHistory("");
      }
      return;
    }

    if (value === "0") {
      setValue(digit);
    } else {
      setValue(value + digit);
    }
  }

  function handleDecimal() {
    if (justCalculated || waitingForSecond || value === DIVIDE_ERROR) {
      setValue("0.");
      setJustCalculated(false);
      setWaitingForSecond(false);
      if (justCalculated) {
        setHistory("");
      }
      return;
    }

    if (value.includes(".")) {
      return;
    }

    setValue(value + ".");
  }

  function handleOperator(op) {
    if (value === DIVIDE_ERROR) {
      return;
    }

    // Continue from the result: 45 + 5 = 50, then + 10
    if (justCalculated) {
      setStoredValue(value);
      setOperator(op);
      setHistory(value + " " + op);
      setJustCalculated(false);
      setWaitingForSecond(true);
      return;
    }

    // Operator pressed twice in a row: just swap the operator
    if (operator !== null && waitingForSecond) {
      setOperator(op);
      setHistory(storedValue + " " + op);
      return;
    }

    // Chained operation: 45 + 5 + calculates 50 right away
    if (operator !== null) {
      const result = computeResult(storedValue, value, operator);
      if (result === DIVIDE_ERROR) {
        showError();
        return;
      }
      setStoredValue(result);
      setValue(result);
      setOperator(op);
      setHistory(result + " " + op);
      setWaitingForSecond(true);
      return;
    }

    // First operator
    setStoredValue(value);
    setOperator(op);
    setHistory(value + " " + op);
    setWaitingForSecond(true);
  }

  function handleEquals() {
    if (operator === null || waitingForSecond) {
      return;
    }

    const result = computeResult(storedValue, value, operator);
    if (result === DIVIDE_ERROR) {
      showError();
      return;
    }

    setHistory(storedValue + " " + operator + " " + value + " =");
    setValue(result);
    setStoredValue(null);
    setOperator(null);
    setJustCalculated(true);
  }

  function handleDelete() {
    if (value === DIVIDE_ERROR) {
      resetAll();
      return;
    }

    if (justCalculated) {
      return;
    }

    // Right after an operator: DEL removes the operator
    if (waitingForSecond) {
      setOperator(null);
      setStoredValue(null);
      setHistory("");
      setWaitingForSecond(false);
      return;
    }

    const shorter = value.slice(0, -1);
    if (shorter === "" || shorter === "-") {
      setValue("0");
    } else {
      setValue(shorter);
    }
  }

  return (
    <div className="calculator">
      <h1 className="title">Calculator</h1>
      <Display history={history} value={value} />
      <Keypad
        onNumber={handleNumber}
        onOperator={handleOperator}
        onEquals={handleEquals}
        onDecimal={handleDecimal}
        onClear={resetAll}
        onDelete={handleDelete}
      />
    </div>
  );
}

export default App;
