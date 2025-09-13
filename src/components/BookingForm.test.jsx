/**
 * Testes unitários para o componente BookingForm
 * Testa renderização, validação e submissão do formulário
 */

import { describe, it, expect, vi, beforeEach } from 'vitest'
import { render, screen, fireEvent, waitFor } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import BookingForm from './BookingForm'

// Mocks das props
const mockProps = {
  availableTimes: ['17:00', '18:00', '19:00', '20:00'],
  updateTimes: vi.fn(),
  onSubmit: vi.fn(),
  isSubmitting: false
}

describe('BookingForm', () => {
  beforeEach(() => {
    // Limpa os mocks antes de cada teste
    vi.clearAllMocks()
  })

  it('renderiza o formulário corretamente', () => {
    render(<BookingForm {...mockProps} />)
    
    // Verifica se todos os campos estão presentes
    expect(screen.getByLabelText(/nome completo/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/data da reserva/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/horário/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/número de pessoas/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/ocasião/i)).toBeInTheDocument()
    
    // Verifica se o botão de submit está presente
    expect(screen.getByRole('button', { name: /confirmar reserva/i })).toBeInTheDocument()
  })

  it('exibe horários disponíveis no select', () => {
    render(<BookingForm {...mockProps} />)
    
    const timeSelect = screen.getByLabelText(/horário/i)
    
    // Verifica se os horários estão disponíveis como opções
    mockProps.availableTimes.forEach(time => {
      expect(screen.getByRole('option', { name: time })).toBeInTheDocument()
    })
  })

  it('valida campos obrigatórios', async () => {
    const user = userEvent.setup()
    render(<BookingForm {...mockProps} />)
    
    const submitButton = screen.getByRole('button', { name: /confirmar reserva/i })
    
    // Verifica se o botão está desabilitado inicialmente (formulário inválido)
    expect(submitButton).toBeDisabled()
    
    // Interage com os campos para ativar validação
    const nameInput = screen.getByLabelText(/nome completo/i)
    const emailInput = screen.getByLabelText(/email/i)
    const dateInput = screen.getByLabelText(/data da reserva/i)
    const timeSelect = screen.getByLabelText(/horário/i)
    
    // Foca e desfoca os campos para marcar como touched
    await user.click(nameInput)
    await user.tab()
    await user.click(emailInput)
    await user.tab()
    await user.click(dateInput)
    await user.tab()
    await user.click(timeSelect)
    await user.tab()
    
    // Verifica se as mensagens de erro aparecem
    await waitFor(() => {
      expect(screen.getByText(/nome é obrigatório/i)).toBeInTheDocument()
      expect(screen.getByText(/email é obrigatório/i)).toBeInTheDocument()
      expect(screen.getByText(/data é obrigatória/i)).toBeInTheDocument()
      expect(screen.getByText(/horário é obrigatório/i)).toBeInTheDocument()
    })
    
    // Verifica se onSubmit não foi chamado
    expect(mockProps.onSubmit).not.toHaveBeenCalled()
  })

  it('valida formato de email', async () => {
    const user = userEvent.setup()
    render(<BookingForm {...mockProps} />)
    
    const emailInput = screen.getByLabelText(/email/i)
    
    // Insere email inválido
    await user.type(emailInput, 'email-invalido')
    await user.tab() // Trigger blur event
    
    // Verifica se a mensagem de erro aparece
    await waitFor(() => {
      expect(screen.getByText(/email deve ter um formato válido/i)).toBeInTheDocument()
    })
  })

  it('não permite datas passadas', async () => {
    const user = userEvent.setup()
    render(<BookingForm {...mockProps} />)
    
    const dateInput = screen.getByLabelText(/data da reserva/i)
    
    // Insere data passada
    const yesterday = new Date()
    yesterday.setDate(yesterday.getDate() - 1)
    const yesterdayString = yesterday.toISOString().split('T')[0]
    
    await user.type(dateInput, yesterdayString)
    await user.tab() // Trigger blur event
    
    // Verifica se a mensagem de erro aparece
    await waitFor(() => {
      expect(screen.getByText(/data não pode ser no passado/i)).toBeInTheDocument()
    })
  })

  it('valida número de pessoas', async () => {
    const user = userEvent.setup()
    render(<BookingForm {...mockProps} />)
    
    const guestsInput = screen.getByLabelText(/número de pessoas/i)
    
    // Testa valor menor que 1
    await user.clear(guestsInput)
    await user.type(guestsInput, '0')
    await user.tab()
    
    await waitFor(() => {
      expect(screen.getByText(/número de pessoas deve ser pelo menos 1/i)).toBeInTheDocument()
    })
    
    // Testa valor maior que 10
    await user.clear(guestsInput)
    await user.type(guestsInput, '15')
    await user.tab()
    
    await waitFor(() => {
      expect(screen.getByText(/número máximo de pessoas é 10/i)).toBeInTheDocument()
    })
  })

  it('chama updateTimes quando a data muda', async () => {
    const user = userEvent.setup()
    render(<BookingForm {...mockProps} />)
    
    const dateInput = screen.getByLabelText(/data da reserva/i)
    const today = new Date().toISOString().split('T')[0]
    
    await user.type(dateInput, today)
    
    // Verifica se updateTimes foi chamado
    expect(mockProps.updateTimes).toHaveBeenCalledWith(today)
  })

  it('submete formulário com dados válidos', async () => {
    const user = userEvent.setup()
    render(<BookingForm {...mockProps} />)
    
    // Preenche todos os campos obrigatórios
    await user.type(screen.getByLabelText(/nome completo/i), 'João Silva')
    await user.type(screen.getByLabelText(/email/i), 'joao@email.com')
    
    const tomorrow = new Date()
    tomorrow.setDate(tomorrow.getDate() + 1)
    const tomorrowString = tomorrow.toISOString().split('T')[0]
    
    await user.type(screen.getByLabelText(/data da reserva/i), tomorrowString)
    await user.selectOptions(screen.getByLabelText(/horário/i), '19:00')
    await user.clear(screen.getByLabelText(/número de pessoas/i))
    await user.type(screen.getByLabelText(/número de pessoas/i), '4')
    
    // Submete o formulário
    const submitButton = screen.getByRole('button', { name: /confirmar reserva/i })
    await user.click(submitButton)
    
    // Verifica se onSubmit foi chamado com os dados corretos
    await waitFor(() => {
      expect(mockProps.onSubmit).toHaveBeenCalledWith({
        name: 'João Silva',
        email: 'joao@email.com',
        date: tomorrowString,
        time: '19:00',
        guests: 4,
        occasion: 'birthday' // valor padrão
      })
    })
  })

  it('desabilita botão durante submissão', () => {
    const submittingProps = { ...mockProps, isSubmitting: true }
    render(<BookingForm {...submittingProps} />)
    
    const submitButton = screen.getByRole('button', { name: /processando/i })
    expect(submitButton).toBeDisabled()
  })

  it('mostra texto de ajuda para campos', () => {
    render(<BookingForm {...mockProps} />)
    
    expect(screen.getByText(/mínimo 1 pessoa, máximo 10 pessoas/i)).toBeInTheDocument()
    expect(screen.getByText(/nos ajude a tornar sua experiência ainda mais especial/i)).toBeInTheDocument()
  })

  it('tem atributos de acessibilidade corretos', () => {
    render(<BookingForm {...mockProps} />)
    
    const nameInput = screen.getByLabelText(/nome completo/i)
    const emailInput = screen.getByLabelText(/email/i)
    const dateInput = screen.getByLabelText(/data da reserva/i)
    const timeSelect = screen.getByLabelText(/horário/i)
    const guestsInput = screen.getByLabelText(/número de pessoas/i)
    
    // Verifica atributos required
    expect(nameInput).toHaveAttribute('required')
    expect(emailInput).toHaveAttribute('required')
    expect(dateInput).toHaveAttribute('required')
    expect(timeSelect).toHaveAttribute('required')
    expect(guestsInput).toHaveAttribute('required')
    
    // Verifica tipos de input
    expect(emailInput).toHaveAttribute('type', 'email')
    expect(dateInput).toHaveAttribute('type', 'date')
    expect(guestsInput).toHaveAttribute('type', 'number')
    
    // Verifica limites
    expect(guestsInput).toHaveAttribute('min', '1')
    expect(guestsInput).toHaveAttribute('max', '10')
  })

  it('limpa horário selecionado quando não está disponível na nova data', async () => {
    const user = userEvent.setup()
    
    // Props iniciais com horários disponíveis
    const initialProps = {
      ...mockProps,
      availableTimes: ['17:00', '18:00', '19:00']
    }
    
    const { rerender } = render(<BookingForm {...initialProps} />)
    
    const timeSelect = screen.getByLabelText(/horário/i)
    
    // Seleciona um horário
    await user.selectOptions(timeSelect, '19:00')
    expect(timeSelect.value).toBe('19:00')
    
    // Simula mudança de horários disponíveis (como se a data tivesse mudado)
    const newProps = {
      ...mockProps,
      availableTimes: ['20:00', '21:00', '22:00'] // 19:00 não está mais disponível
    }
    
    rerender(<BookingForm {...newProps} />)
    
    // Verifica se o horário foi limpo
    expect(timeSelect.value).toBe('')
  })
})
