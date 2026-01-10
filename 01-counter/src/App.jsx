import "./App.css";

export default function App() {
  return (
    <div className="container">
      <Counter />
    </div>
  )
}


export function Counter() {
  return (
    <div className="counter">
      <button type="button" className="counter__button"></button>
      <div className="card">
        <span className="card__content">1</span>
      </div>
      <button type="button" className="counter__button"></button>
    </div>
  )
}
