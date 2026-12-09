import { Route, Routes } from 'react-router-dom'
import { HomePage } from './Pages/HomePage'
import './App.css'

function App() {

  return (
    <>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/checkout" element={<h1>Checkout Page</h1>} />
      </Routes>
    </>
  )
}

export default App
