import { Route, Routes } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { HomePage } from './Pages/HomePage'
import { CheckoutPage } from './Pages/CheckoutPage'
import { OrdersPage } from './Pages/OrdersPage'
import { TrackingPage } from './Pages/TrackingPage'
import './App.css'

function App() {
  const [cart, setCart] = useState([]);
  const [error, setError] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      setError(null);
      setLoading(true);
      axios.get('/api/cart-items')
      .then((response) => {
        setCart(response.data);
      });
    } catch (error) {
      setError(error);
      console.error('Error fetching cart items:', error);
    } finally {
      setLoading(false);
    }
  }, []);

  return (
    <>
      <Routes>
        <Route index element={<HomePage cart={cart} error={error} loading={loading} />} />
        <Route path="/checkout" element={<CheckoutPage cart={cart} />} />
        <Route path="/orders" element={<OrdersPage />} />
        <Route path="/tracking" element={<TrackingPage />} />
      </Routes>
    </>
  )
}

export default App
