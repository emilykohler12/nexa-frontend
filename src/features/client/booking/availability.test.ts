import { describe, it, expect } from 'vitest'
import { overlapsBooked, slotsFromAvailability, type AvailabilityResponse } from './availability'

// R-01 por duración: el servidor no admite dos turnos que se pisen, así que la pantalla no ofrece un inicio que cae
// adentro de otro turno.
describe('overlapsBooked', () => {
  const ranges = [{ time: '16:00', duration: 90 }]

  it('un inicio adentro del turno se pisa (16:30 con un turno de 16:00 que dura 90 minutos)', () => {
    expect(overlapsBooked('16:30', 30, ranges)).toBe(true)
    expect(overlapsBooked('16:00', 30, ranges)).toBe(true)
  })

  it('un turno que empieza justo cuando el otro termina no se pisa', () => {
    expect(overlapsBooked('17:30', 60, ranges)).toBe(false)
  })

  it('un turno largo que arranca antes y llega a pisar el siguiente se pisa', () => {
    expect(overlapsBooked('15:00', 90, ranges)).toBe(true)
    expect(overlapsBooked('14:30', 90, ranges)).toBe(false)
  })

  it('sin turnos reservados nada se pisa', () => {
    expect(overlapsBooked('10:00', 120, [])).toBe(false)
  })
})

describe('slotsFromAvailability con rangos ocupados', () => {
  // 2026-12-07 es lunes (en el backend, día 0).
  const base: AvailabilityResponse = {
    availability: [{ dayOfWeek: 0, startTime: '08:00', endTime: '20:00' }],
    earliestStart: '00:00',
  }

  it('descarta los inicios que caen adentro de un turno de otro horario', () => {
    const sinRangos = slotsFromAvailability({ ...base, serviceDuration: 30 }, '2026-12-07').regular
    const conRango  = slotsFromAvailability({
      ...base, serviceDuration: 30, bookedRanges: [{ time: '11:00', duration: 90 }],
    }, '2026-12-07').regular

    expect(sinRangos.length).toBeGreaterThan(conRango.length)
    // Todo inicio que quedó termina antes de las 11:00 o empieza después de las 12:30.
    for (const t of conRango) {
      const [h, m] = t.split(':').map(Number)
      const start = h * 60 + m
      expect(start + 30 <= 11 * 60 || start >= 12 * 60 + 30).toBe(true)
    }
  })

  it('usa la duración del servicio: un servicio largo pierde también el inicio que llega a pisar el turno', () => {
    const corto = slotsFromAvailability({ ...base, serviceDuration: 30,  bookedRanges: [{ time: '11:00', duration: 60 }] }, '2026-12-07').regular
    const largo = slotsFromAvailability({ ...base, serviceDuration: 240, bookedRanges: [{ time: '11:00', duration: 60 }] }, '2026-12-07').regular

    expect(largo.length).toBeLessThan(corto.length)
  })

  it('si el servidor no manda rangos, no cambia nada respecto de bookedTimes', () => {
    const res = slotsFromAvailability({ ...base, bookedTimes: ['10:00'] }, '2026-12-07').regular
    expect(res).not.toContain('10:00')
    expect(res.length).toBeGreaterThan(0)
  })
})
