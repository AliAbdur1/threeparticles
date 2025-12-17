import { useState } from 'react'

import './App.css'
import Example from './components/Example'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <Example />
    </>
  )
}

export default App
