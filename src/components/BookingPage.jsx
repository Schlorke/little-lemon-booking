/**
 * BookingPage - Componente pai que gerencia o estado dos horários disponíveis
 * e renderiza o formulário de reserva
 */

import { useState, useReducer } from 'react'
import BookingForm from './BookingForm'

// Função para simular API de horários disponíveis
const fetchAPI = (date) => {
  // Simula horários disponíveis baseados na data
  const times = [
    '17:00', '17:30', '18:00', '18:30', 
    '19:00', '19:30', '20:00', '20:30', 
    '21:00', '21:30', '22:00'
  ]
  
  // Simula alguns horários ocupados aleatoriamente
  const availableTimes = times.filter(() => Math.random() > 0.3)
  
  return availableTimes.length > 0 ? availableTimes : ['19:00', '20:00', '21:00']
}

// Função para simular envio da reserva
const submitAPI = (formData) => {
  // Simula delay de API
  return new Promise((resolve) => {
    setTimeout(() => {
      console.log('Reserva enviada com sucesso:', formData)
      resolve(true)
    }, 1000)
  })
}

// Reducer para gerenciar os horários disponíveis
const timesReducer = (state, action) => {
  switch (action.type) {
    case 'UPDATE_TIMES':
      return fetchAPI(action.date)
    default:
      return state
  }
}

// Função para inicializar horários disponíveis
const initializeTimes = () => {
  const today = new Date().toISOString().split('T')[0]
  return fetchAPI(today)
}

function BookingPage() {
  const [availableTimes, dispatchTimes] = useReducer(timesReducer, [], initializeTimes)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitMessage, setSubmitMessage] = useState('')

  // Função para atualizar horários quando a data muda
  const updateTimes = (selectedDate) => {
    dispatchTimes({ type: 'UPDATE_TIMES', date: selectedDate })
  }

  // Função para submeter a reserva
  const submitForm = async (formData) => {
    setIsSubmitting(true)
    setSubmitMessage('')
    
    try {
      const success = await submitAPI(formData)
      if (success) {
        setSubmitMessage('Reserva confirmada com sucesso! Você receberá um email de confirmação em breve.')
        // Atualiza horários disponíveis após a reserva
        updateTimes(formData.date)
      }
    } catch (error) {
      setSubmitMessage('Erro ao processar reserva. Tente novamente.')
      console.error('Erro na reserva:', error)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="booking-page" aria-labelledby="booking-title">
      <div className="container">
        <header className="booking-header">
          <h2 id="booking-title">Reserve sua Mesa</h2>
          <p>
            Faça sua reserva no Little Lemon e desfrute de uma experiência gastronômica única.
            Todos os campos são obrigatórios.
          </p>
        </header>

        {submitMessage && (
          <div 
            className={`submit-message ${submitMessage.includes('sucesso') ? 'success' : 'error'}`}
            role="alert"
            aria-live="polite"
          >
            {submitMessage}
          </div>
        )}

        <BookingForm 
          availableTimes={availableTimes}
          updateTimes={updateTimes}
          onSubmit={submitForm}
          isSubmitting={isSubmitting}
        />
      </div>
    </section>
  )
}

export default BookingPage
