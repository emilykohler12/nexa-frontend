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
    expect(screen.getByText(`Versión ${PRIVACY_POLICY_VERSION}. Última actualización: 6/12/2026.`)).toBeInTheDocument()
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
  // La política solo dice lo que el sistema hace: sin chatbot, sin herramientas de seguimiento y sin prometer una
  // nueva aceptación que no se pide (la versión solo se graba).
  it('no menciona el chatbot de WhatsApp, Meta Pixel ni Google Analytics, y no promete pedir una nueva aceptación', () => {
    render(<MemoryRouter><PrivacyPolicyPage /></MemoryRouter>)
    expect(screen.queryByText(/chatbot/i)).toBeNull()
    expect(screen.queryByText(/Meta Pixel|Google Analytics/)).toBeNull()
    expect(screen.queryByText(/aceptes de nuevo/)).toBeNull()
    expect(screen.getByText(/No usamos cookies de publicidad ni de seguimiento/)).toBeInTheDocument()
    expect(screen.getByText(/Si la tienda está activa y comprás productos/)).toBeInTheDocument()
  })

})
