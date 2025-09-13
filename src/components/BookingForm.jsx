/**
 * BookingForm - Formulário de reserva com validação completa e acessibilidade
 * Inclui validação de campos, mensagens de erro e submissão
 */

import { useState, useEffect } from 'react'

function BookingForm({ availableTimes, updateTimes, onSubmit, isSubmitting }) {
  // Estado do formulário
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    date: '',
    time: '',
    guests: 1,
    occasion: 'birthday'
  })

  // Estado de erros de validação
  const [errors, setErrors] = useState({})
  
  // Estado de campos tocados (para mostrar erros apenas após interação)
  const [touched, setTouched] = useState({})

  // Função para obter a data mínima (hoje)
  const getMinDate = () => {
    const today = new Date()
    return today.toISOString().split('T')[0]
  }

  // Função para validar email
  const isValidEmail = (email) => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    return emailRegex.test(email)
  }

  // Função para validar formulário
  const validateForm = () => {
    const newErrors = {}

    // Validação do nome
    if (!formData.name.trim()) {
      newErrors.name = 'Nome é obrigatório'
    } else if (formData.name.trim().length < 2) {
      newErrors.name = 'Nome deve ter pelo menos 2 caracteres'
    }

    // Validação do email
    if (!formData.email.trim()) {
      newErrors.email = 'Email é obrigatório'
    } else if (!isValidEmail(formData.email)) {
      newErrors.email = 'Email deve ter um formato válido'
    }

    // Validação da data
    if (!formData.date) {
      newErrors.date = 'Data é obrigatória'
    } else {
      const selectedDate = new Date(formData.date)
      const today = new Date()
      today.setHours(0, 0, 0, 0)
      
      if (selectedDate < today) {
        newErrors.date = 'Data não pode ser no passado'
      }
    }

    // Validação do horário
    if (!formData.time) {
      newErrors.time = 'Horário é obrigatório'
    }

    // Validação do número de pessoas
    if (!formData.guests || formData.guests < 1) {
      newErrors.guests = 'Número de pessoas deve ser pelo menos 1'
    } else if (formData.guests > 10) {
      newErrors.guests = 'Número máximo de pessoas é 10'
    }

    return newErrors
  }

  // Effect para validar em tempo real
  useEffect(() => {
    const newErrors = validateForm()
    setErrors(newErrors)
  }, [formData])

  // Effect para atualizar horários quando a data muda
  useEffect(() => {
    if (formData.date) {
      updateTimes(formData.date)
      // Limpa o horário selecionado quando a data muda
      if (formData.time && !availableTimes.includes(formData.time)) {
        setFormData(prev => ({ ...prev, time: '' }))
      }
    }
  }, [formData.date, updateTimes])

  // Função para lidar com mudanças nos campos
  const handleChange = (e) => {
    const { name, value } = e.target
    
    setFormData(prev => ({
      ...prev,
      [name]: name === 'guests' ? parseInt(value) || '' : value
    }))
  }

  // Função para marcar campo como tocado
  const handleBlur = (fieldName) => {
    setTouched(prev => ({
      ...prev,
      [fieldName]: true
    }))
  }

  // Função para submeter o formulário
  const handleSubmit = (e) => {
    e.preventDefault()
    
    // Marca todos os campos como tocados
    const allFields = Object.keys(formData)
    setTouched(Object.fromEntries(allFields.map(field => [field, true])))

    const formErrors = validateForm()
    
    if (Object.keys(formErrors).length === 0) {
      onSubmit(formData)
    }
  }

  // Verifica se o formulário é válido
  const isFormValid = Object.keys(errors).length === 0 && 
                     formData.name && formData.email && formData.date && 
                     formData.time && formData.guests

  return (
    <form 
      className="form-container" 
      onSubmit={handleSubmit}
      noValidate
      aria-labelledby="booking-title"
    >
      <fieldset>
        <legend className="sr-only">Informações da Reserva</legend>

        {/* Campo Nome */}
        <div className="form-group">
          <label htmlFor="name">
            Nome Completo *
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            onBlur={() => handleBlur('name')}
            required
            aria-describedby={errors.name && touched.name ? 'name-error' : undefined}
            aria-invalid={errors.name && touched.name ? 'true' : 'false'}
            placeholder="Digite seu nome completo"
          />
          {errors.name && touched.name && (
            <span id="name-error" className="error-message" role="alert">
              {errors.name}
            </span>
          )}
        </div>

        {/* Campo Email */}
        <div className="form-group">
          <label htmlFor="email">
            Email *
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            onBlur={() => handleBlur('email')}
            required
            aria-describedby={errors.email && touched.email ? 'email-error' : undefined}
            aria-invalid={errors.email && touched.email ? 'true' : 'false'}
            placeholder="Digite seu email"
          />
          {errors.email && touched.email && (
            <span id="email-error" className="error-message" role="alert">
              {errors.email}
            </span>
          )}
        </div>

        {/* Campo Data */}
        <div className="form-group">
          <label htmlFor="date">
            Data da Reserva *
          </label>
          <input
            type="date"
            id="date"
            name="date"
            value={formData.date}
            onChange={handleChange}
            onBlur={() => handleBlur('date')}
            min={getMinDate()}
            required
            aria-describedby={errors.date && touched.date ? 'date-error' : undefined}
            aria-invalid={errors.date && touched.date ? 'true' : 'false'}
          />
          {errors.date && touched.date && (
            <span id="date-error" className="error-message" role="alert">
              {errors.date}
            </span>
          )}
        </div>

        {/* Campo Horário */}
        <div className="form-group">
          <label htmlFor="time">
            Horário *
          </label>
          <select
            id="time"
            name="time"
            value={formData.time}
            onChange={handleChange}
            onBlur={() => handleBlur('time')}
            required
            aria-describedby={errors.time && touched.time ? 'time-error' : undefined}
            aria-invalid={errors.time && touched.time ? 'true' : 'false'}
          >
            <option value="">Selecione um horário</option>
            {availableTimes.map(time => (
              <option key={time} value={time}>
                {time}
              </option>
            ))}
          </select>
          {errors.time && touched.time && (
            <span id="time-error" className="error-message" role="alert">
              {errors.time}
            </span>
          )}
          {availableTimes.length === 0 && formData.date && (
            <span className="info-message">
              Carregando horários disponíveis...
            </span>
          )}
        </div>

        {/* Campo Número de Pessoas */}
        <div className="form-group">
          <label htmlFor="guests">
            Número de Pessoas *
          </label>
          <input
            type="number"
            id="guests"
            name="guests"
            value={formData.guests}
            onChange={handleChange}
            onBlur={() => handleBlur('guests')}
            min="1"
            max="10"
            required
            aria-describedby={errors.guests && touched.guests ? 'guests-error' : 'guests-help'}
            aria-invalid={errors.guests && touched.guests ? 'true' : 'false'}
          />
          <small id="guests-help" className="help-text">
            Mínimo 1 pessoa, máximo 10 pessoas
          </small>
          {errors.guests && touched.guests && (
            <span id="guests-error" className="error-message" role="alert">
              {errors.guests}
            </span>
          )}
        </div>

        {/* Campo Ocasião */}
        <div className="form-group">
          <label htmlFor="occasion">
            Ocasião
          </label>
          <select
            id="occasion"
            name="occasion"
            value={formData.occasion}
            onChange={handleChange}
            aria-describedby="occasion-help"
          >
            <option value="birthday">Aniversário</option>
            <option value="anniversary">Aniversário de Casamento</option>
            <option value="business">Negócios</option>
            <option value="date">Encontro Romântico</option>
            <option value="celebration">Celebração</option>
            <option value="other">Outro</option>
          </select>
          <small id="occasion-help" className="help-text">
            Nos ajude a tornar sua experiência ainda mais especial
          </small>
        </div>

        {/* Botão de Submit */}
        <button
          type="submit"
          className="btn btn-primary"
          disabled={!isFormValid || isSubmitting}
          aria-describedby="submit-help"
        >
          {isSubmitting ? 'Processando...' : 'Confirmar Reserva'}
        </button>
        
        {!isFormValid && (
          <small id="submit-help" className="help-text">
            Preencha todos os campos obrigatórios para continuar
          </small>
        )}
      </fieldset>
    </form>
  )
}

export default BookingForm
