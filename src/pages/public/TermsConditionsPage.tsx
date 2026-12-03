import { LegalDocumentPage } from './LegalDocumentPage'

// Términos y Condiciones, texto del 03/12/2026. Se acepta junto con la Política de Privacidad (su versión es la que se
// graba en users.terms_version).
const UPDATED_AT = '3/12/2026'

const SECTIONS: { title: string; text: string }[] = [
  {
    title: '1. Quién presta el servicio.',
    text: 'Los servicios de estética los presta Loren Estudio de Belleza, de Lorena Gonzalez (Posadas, Misiones). Nexa es la plataforma web con la que reservás, desarrollada y mantenida por Emily Noralí Kohler, que no presta los servicios de belleza ni fija sus precios.',
  },
  {
    title: '2. Aceptación.',
    text: 'Al crear tu cuenta aceptás estos términos y la Política de Privacidad vigente. Guardamos la fecha, la hora y la versión que aceptaste. Si no estás de acuerdo, no uses el servicio.',
  },
  {
    title: '3. Qué podés hacer en la plataforma.',
    text: 'Reservar turnos, pagar la seña, ver y gestionar tus turnos y, si la tienda está activa, comprar productos. Las reservas se hacen únicamente en la plataforma. El ícono de WhatsApp sirve para consultas al estudio y, si preferís no pagar con Mercado Pago, para coordinar la seña con Loren.',
  },
  {
    title: '4. Tus responsabilidades.',
    text: 'Dar información correcta y completa al registrarte. Mantener en secreto tu contraseña. No usar la plataforma para actividades ilícitas ni fraudulentas, ni para acceder a cuentas de otras personas o interferir con el sistema. Cumplir las reglas de cancelación del punto 6.',
  },
  {
    title: '5. Seña y pagos.',
    text: 'Para reservar se paga una seña que define Loren, hoy de $5.000 por turno. Vas a ver el monto antes de confirmar. El pago se hace con Mercado Pago (tarjeta o transferencia) y la seña se acredita directamente en la cuenta de Loren. Si elegís Mercado Pago y no pagás dentro de los 20 minutos, el turno se cancela y el horario queda libre. Si coordinás la seña por WhatsApp, el turno no se libera solo.',
  },
  {
    title: '6. Cancelación, reprogramación y ausencia.',
    text: 'Si cancelás con 12 horas o más de anticipación, se te devuelve la seña completa. Si cancelás con menos de 12 horas, o no venís sin avisar, Loren retiene el 100 % de la seña. La tolerancia de llegada es de 30 minutos: pasado ese tiempo el turno pasa a «No asistió», el horario sigue ocupado y la seña queda retenida según la regla anterior. Podés reprogramar tu turno sin límite de veces, sujeto a disponibilidad, y la seña se mantiene para el nuevo turno. Si contrataste un combo y cancelás una parte, se anulan solo esos servicios y la seña se ajusta a los que quedan. Si cancelaste y no habías pagado la seña, no hay reembolso. Loren puede aceptar excepciones por fuerza mayor: consultá por WhatsApp.',
  },
  {
    title: '7. Derecho de arrepentimiento.',
    text: 'Como la compra es a distancia, tenés derecho a revocar la aceptación según el art. 34 de la Ley 24.240. Para ejercerlo, escribí a lorenestudiodebelleza@gmail.com indicando tu turno o tu compra, sin trámite previo, y te damos un código de registro de tu solicitud dentro de las 24 horas. La ley exceptúa el caso en que ya usaste el servicio. Las reglas de cancelación del punto 6 no limitan este derecho.',
  },
  {
    title: '8. Responsabilidad.',
    text: 'Procuramos que la plataforma funcione de forma continua, pero puede haber interrupciones por mantenimiento o fallas técnicas de proveedores. Loren no responde por esas interrupciones ni por la información incorrecta que cargues. Nada de estos términos limita derechos que la ley no permite limitar.',
  },
  {
    title: '9. Privacidad y cookies.',
    text: 'El tratamiento de tus datos personales y el uso de cookies se rigen por la Política de Privacidad.',
  },
  {
    title: '10. Propiedad intelectual.',
    text: 'El software y el diseño de Nexa pertenecen a Emily Noralí Kohler. El nombre, el logo y los contenidos del estudio pertenecen a Loren. Si dejás una reseña, autorizás a Loren a mostrarla. Conservás tus derechos sobre las imágenes de referencia que subas.',
  },
  {
    title: '11. Cambios.',
    text: 'Si estos términos cambian de forma relevante, te avisamos por correo antes de que rijan. La versión vigente está siempre en el sitio.',
  },
  {
    title: '12. Ley aplicable y reclamos.',
    text: 'Estos términos se rigen por la ley argentina. Los reclamos se presentan ante los tribunales ordinarios de Posadas, sin perjuicio de los derechos que la normativa de defensa del consumidor te reconoce, incluido reclamar ante la autoridad de defensa del consumidor.',
  },
  {
    title: '13. Contacto.',
    text: 'Escribí a lorenestudiodebelleza@gmail.com o consultá por WhatsApp al estudio.',
  },
]

export function TermsConditionsPage() {
  return (
    <LegalDocumentPage title="Términos y Condiciones" updatedAt={UPDATED_AT}>
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {SECTIONS.map(({ title, text }) => (
          <section key={title}>
            <p style={{ margin: 0 }}>
              <strong>{title}</strong> {text}
            </p>
          </section>
        ))}
      </div>
    </LegalDocumentPage>
  )
}
