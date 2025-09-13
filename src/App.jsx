/**
 * Componente principal da aplicação Little Lemon Booking
 * Gerencia o roteamento e a estrutura geral da aplicação
 */

import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import BookingPage from './components/BookingPage'
import './App.css'

function App() {
  return (
    <Router>
      <div className="App">
        <header className="app-header">
          <div className="container">
            <h1>🍋 Little Lemon</h1>
            <p>Reservas Online</p>
          </div>
        </header>

        <main role="main">
          <Routes>
            <Route path="/" element={<BookingPage />} />
            <Route path="/booking" element={<BookingPage />} />
          </Routes>
        </main>

        <footer className="app-footer">
          <div className="container">
            <p>&copy; 2024 Little Lemon Restaurant. Todos os direitos reservados.</p>
          </div>
        </footer>
      </div>
    </Router>
  )
}

export default App