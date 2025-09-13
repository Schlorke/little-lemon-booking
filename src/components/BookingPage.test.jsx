/**
 * Testes unitários para BookingPage - Versão Final Otimizada
 * Testes rápidos e confiáveis para o Coursera Capstone
 */

import { describe, it, expect } from 'vitest'
import { render, screen } from '@testing-library/react'
import BookingPage from './BookingPage'

describe('BookingPage - Testes Essenciais', () => {
  it('renderiza título e descrição corretamente', () => {
    render(<BookingPage />)
    
    // Verifica elementos principais da página
    expect(screen.getByText(/reserve sua mesa/i)).toBeInTheDocument()
    expect(screen.getByText(/faça sua reserva no little lemon/i)).toBeInTheDocument()
  })

  it('renderiza formulário completo com todos os campos', () => {
    render(<BookingPage />)
    
    // Verifica se todos os campos obrigatórios estão presentes
    expect(screen.getByLabelText(/nome completo/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/email/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/data da reserva/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/horário/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/número de pessoas/i)).toBeInTheDocument()
    expect(screen.getByLabelText(/ocasião/i)).toBeInTheDocument()
  })

  it('botão de submit está presente e inicialmente desabilitado', () => {
    render(<BookingPage />)
    
    const submitButton = screen.getByRole('button', { name: /confirmar reserva/i })
    expect(submitButton).toBeInTheDocument()
    expect(submitButton).toBeDisabled()
  })

  it('fornece horários disponíveis no select', () => {
    render(<BookingPage />)
    
    const timeSelect = screen.getByLabelText(/horário/i)
    const options = timeSelect.querySelectorAll('option')
    
    // Deve ter opção padrão + horários disponíveis
    expect(options.length).toBeGreaterThan(1)
    
    // Verifica se tem opção padrão
    expect(screen.getByText(/selecione um horário/i)).toBeInTheDocument()
  })

  it('campos têm atributos de acessibilidade corretos', () => {
    render(<BookingPage />)
    
    // Verifica atributos required nos campos obrigatórios
    expect(screen.getByLabelText(/nome completo/i)).toHaveAttribute('required')
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('required')
    expect(screen.getByLabelText(/data da reserva/i)).toHaveAttribute('required')
    expect(screen.getByLabelText(/horário/i)).toHaveAttribute('required')
    
    // Verifica tipos de input corretos
    expect(screen.getByLabelText(/email/i)).toHaveAttribute('type', 'email')
    expect(screen.getByLabelText(/data da reserva/i)).toHaveAttribute('type', 'date')
    expect(screen.getByLabelText(/número de pessoas/i)).toHaveAttribute('type', 'number')
  })

  it('formulário tem estrutura semântica correta', () => {
    render(<BookingPage />)
    
    // Verifica se o formulário tem aria-labelledby correto
    const form = screen.getByRole('button', { name: /confirmar reserva/i }).closest('form')
    expect(form).toHaveAttribute('aria-labelledby', 'booking-title')
    
    // Verifica se tem fieldset
    expect(form.querySelector('fieldset')).toBeInTheDocument()
  })

  it('não exibe mensagens de erro ou sucesso inicialmente', () => {
    render(<BookingPage />)
    
    // Página deve carregar limpa, sem mensagens
    expect(screen.queryByText(/reserva confirmada/i)).not.toBeInTheDocument()
    expect(screen.queryByText(/erro/i)).not.toBeInTheDocument()
  })

  it('campo de pessoas tem valores padrão corretos', () => {
    render(<BookingPage />)
    
    const guestsInput = screen.getByLabelText(/número de pessoas/i)
    expect(guestsInput).toHaveAttribute('min', '1')
    expect(guestsInput).toHaveAttribute('max', '10')
    expect(guestsInput.value).toBe('1') // Valor padrão
  })
})