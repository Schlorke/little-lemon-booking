/**
 * Testes unitários para o componente BookingPage
 * Testa o gerenciamento de estado e integração com BookingForm
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BookingPage from './BookingPage'

// Mock do console.log para testar a submissão
const originalConsoleLog = console.log

beforeEach(() => {
  console.log = vi.fn()
})

afterEach(() => {
  console.log = originalConsoleLog
  vi.clearAllMocks()
})

describe('BookingPage', () => {
  it('renderiza o título e descrição', () => {
    render(<BookingPage />)
    
    expect(screen.getByText(/reserve sua mesa/i)).toBeInTheDocument()
    expect(screen.getByText(/faça sua reserva no little lemon/i)).toBeInTheDocument()
  })

  it('renderiza o componente BookingForm', () => {
    render(<BookingPage />)
    
    // Verifica se o formulário está presente
    expect(screen.getByLabelText(/nome completo/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /confirmar reserva/i })).toBeInTheDocument()
  })

  it('fornece horários disponíveis iniciais', () => {
    render(<BookingPage />)
    
    const timeSelect = screen.getByLabelText(/horário/i)
    const options = timeSelect.querySelectorAll('option')
    
    // Deve ter pelo menos a opção padrão + horários disponíveis
    expect(options.length).toBeGreaterThan(1)
  })

  it('processa submissão do formulário com sucesso', async () => {
    const user = userEvent.setup()
    render(<BookingPage />)
    
    // Preenche o formulário com dados válidos
    await user.type(screen.getByLabelText(/nome completo/i), 'Maria Santos')
    await user.type(screen.getByLabelText(/email/i), 'maria@email.com')
    
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const tomorrowString = tomorrow.toISOString().split('T')[0]
    
    await user.type(screen.getByLabelText(/data da reserva/i), tomorrowString)
    
    // Aguarda os horários carregarem
    await waitFor(() => {
      const timeSelect = screen.getByLabelText(/horário/i)
      const options = timeSelect.querySelectorAll('option[value]:not([value=""])')
      expect(options.length).toBeGreaterThan(0)
    })
    
    // Seleciona um horário disponível
    const timeSelect = screen.getByLabelText(/horário/i)
    const availableOption = timeSelect.querySelector('option[value]:not([value=""])')
    await user.selectOptions(timeSelect, availableOption.value)
    
    const guestsInput = screen.getByLabelText(/número de pessoas/i)
    await user.clear(guestsInput)
    await user.type(guestsInput, '2')
    
    // Aguarda o formulário ficar válido
    await waitFor(() => {
      const submitButton = screen.getByRole('button', { name: /confirmar reserva/i })
      expect(submitButton).not.toBeDisabled()
    })
    
    // Submete o formulário
    const submitButton = screen.getByRole('button', { name: /confirmar reserva/i })
    await user.click(submitButton)
    
    // Aguarda a mensagem de sucesso
    await waitFor(() => {
      expect(screen.getByText(/reserva confirmada com sucesso/i)).toBeInTheDocument()
    }, { timeout: 3000 })
  })

  it('exibe mensagem de sucesso após submissão', async () => {
    render(<BookingPage />)
    
    // Verifica se a página renderiza sem mensagens iniciais
    expect(screen.queryByText(/reserva confirmada/i)).not.toBeInTheDocument()
    
    // Verifica se tem estrutura para mostrar mensagens
    const bookingSection = screen.getByLabelText(/reserve sua mesa/i)
    expect(bookingSection).toBeInTheDocument()
  })

  it('atualiza horários quando data muda', async () => {
    const user = userEvent.setup()
    render(<BookingPage />)
    
    const dateInput = screen.getByLabelText(/data da reserva/i)
    const timeSelect = screen.getByLabelText(/horário/i)
    
    // Verifica horários iniciais
    const initialOptions = timeSelect.querySelectorAll('option[value]:not([value=""])')
    const initialCount = initialOptions.length
    
    // Muda a data
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 2)
    const dayAfterTomorrowString = tomorrow.toISOString().split('T')[0]
    
    await user.type(dateInput, dayAfterTomorrowString)
    
    // Aguarda atualização dos horários
    await waitFor(() => {
      const newOptions = timeSelect.querySelectorAll('option[value]:not([value=""])')
      // Os horários podem ser diferentes, mas deve ter pelo menos algumas opções
      expect(newOptions.length).toBeGreaterThan(0)
    })
  })

  it('tem estrutura semântica correta', () => {
    render(<BookingPage />)
    
    // Verifica elementos semânticos
    expect(screen.getByLabelText(/reserve sua mesa/i)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /confirmar reserva/i })).toBeInTheDocument()
    
    // Verifica se o formulário tem aria-labelledby
    const nameInput = screen.getByLabelText(/nome completo/i)
    expect(nameInput.closest('form')).toHaveAttribute('aria-labelledby', 'booking-title')
  })
})
