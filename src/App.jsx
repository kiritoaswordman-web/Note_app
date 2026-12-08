import { useState } from 'react'
import Navbar from '../component/Navbar'
import './App.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    <Navbar/>

      <h1>hello kirito you are the best</h1>
    </>
  )
}

export default App
