import React from 'react'
import ReactDOM from 'react-dom/client'

function App() {
  const [count, setCount] = React.useState(0)
  return (
    <>
      <h1>Tap to Earn</h1>
      <div className="counter">{count}</div>
      <button onClick={() => setCount(c => c + 1)}>TAP!</button>
    </>
  )
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />)
