import Counter from './Counter'
import './App.css'

function App() {
  return (
    <main className="app-container">
      <div className="app-header">
        <h1 className="app-title">React Counter</h1>
        <p className="app-subtitle">
          Use the buttons below to update the count.
        </p>
      </div>
      <Counter />
    </main>
  )
}

export default App
