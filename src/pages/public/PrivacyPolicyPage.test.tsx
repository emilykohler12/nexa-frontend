import { describe, it, expect, vi } from 'vitest'
import { render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { PrivacyPolicyPage } from './PrivacyPolicyPage'
import { PRIVACY_POLICY_VERSION } from '@/app/config/legal'

vi.mock('@/features/tenant/TenantContext', () => ({
  useTenant: () => ({ business: { name: 'Test', primaryColor: '#000' } }),
}))

// RF-08 — la política muestra la versión que se graba al aceptarla.
describe('PrivacyPolicyPage', () => {
  it('muestra la versión vigente de la política', () => {
    render(<MemoryRouter><PrivacyPolicyPage /></MemoryRouter>)
    expect(screen.getByText(`Versión ${PRIVACY_POLICY_VERSION}. Última actualización: 3/12/2026.`)).toBeInTheDocument()
  })

  it('la versión vigente es 2026-12, la del texto reescrito el 3/12/2026', () => {
    expect(PRIVACY_POLICY_VERSION).toBe('2026-12')
  })

  it('explica para qué se usa el correo: recordatorios, avisos de turno y mensajes de la cuenta, sin campañas', () => {
    render(<MemoryRouter><PrivacyPolicyPage /></MemoryRouter>)
    expect(screen.getByText(/recordatorios de tus turnos \(unas 5 horas antes\).*No lo usamos para campañas ni publicidad/)).toBeInTheDocument()
  })

  it('nombra a la responsable y a la encargada del tratamiento y las 13 secciones', () => {
    render(<MemoryRouter><PrivacyPolicyPage /></MemoryRouter>)
    expect(screen.getByText(/Lorena Gonzalez, titular de Loren Estudio de Belleza/)).toBeInTheDocument()
    expect(screen.getByText(/Emily Noralí Kohler, que desarrolló y mantiene el sistema Nexa/)).toBeInTheDocument()
    expect(screen.getByText('13. Cambios en esta política.')).toBeInTheDocument()
  })
})
