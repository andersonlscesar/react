import "./App.css";
import {useState} from "react";

export default function App() {
  return (
    <div className="container">
      <Counter />
    </div>
  )
}


export function Counter() {
  const [count, setCount] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);

  function handleScaleButton(e) {

    if (e.type === "mousedown") {
      e.target.classList.add("scale-down");
    }

    if (e.type === "mouseup" || e.type === "mouseleave") {
      e.target.classList.remove("scale-down");
    }

  }

  function handleIncrement() {
    setIsFlipping(true);
    setCount( c => c + 1);
    setTimeout(() => setIsFlipping(false), 1000);
  }

  function handleDecrement() {
    setIsFlipping(true);
    setCount(c => c - 1);
    setTimeout(() => setIsFlipping(false), 1000);
  }

  return (
    <div className="counter">
      <button type="button" onMouseDown={handleScaleButton}
                            onMouseLeave={handleScaleButton}
                            onMouseUp={handleScaleButton}
                            onClick={handleDecrement}
                            className="counter__button"></button>
      <div className={`card ${isFlipping ? "flipper" : ""}`}>
        <span className="card__content">{count}</span>
      </div>
      <button type="button" onMouseDown={handleScaleButton}
                            onMouseLeave={handleScaleButton}
                            onMouseUp={handleScaleButton}
                            onClick={handleIncrement}
                            className="counter__button"></button>
    </div>
  )
}
