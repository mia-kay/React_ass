import { useState } from 'react'

function Counter() {
  const [count, setCount] = useState(0)

  function handleIncrease() {
    setCount((prevCount) => prevCount + 1)
  }

  function handleDecrease() {
    setCount((prevCount) => prevCount - 1)
  }

  return (
    <section className="counter-card" aria-label="Counter">
      <p className="counter-label">Current Count</p>
      <div className="counter-value" aria-live="polite">
        {count}
      </div>
      <div className="counter-actions">
        <button
          type="button"
          className="counter-btn counter-btn-decrease"
          onClick={handleDecrease}
        >
          Decrease Count
        </button>
        <button
          type="button"
          className="counter-btn counter-btn-increase"
          onClick={handleIncrease}
        >
          Increase Count
        </button>
      </div>
    </section>
  )
}

export default Counter
