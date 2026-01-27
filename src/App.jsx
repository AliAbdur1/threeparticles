import { useState } from 'react'

import './App.css'
import ParticleEx from './components/ParticleEx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <ParticleEx />
    </>
  )
}

export default App
