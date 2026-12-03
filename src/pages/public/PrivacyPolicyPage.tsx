import { LegalDocumentPage } from './LegalDocumentPage'
import { PRIVACY_POLICY_VERSION } from '@/app/config/legal'

// Texto de la Política de Privacidad, versión 2026-12 (03/12/2026). Si cambia el texto hay que subir
// PRIVACY_POLICY_VERSION acá y en el backend (src/app/constants/legal.ts).
const UPDATED_AT = '3/12/2026'

const SECTIONS: { title: string; text: string }[] = [
  {
    title: '1. Quién es responsable de tus datos.',
    text: 'Lorena Gonzalez, titular de Loren Estudio de Belleza (Posadas, Misiones), es la responsable del tratamiento de tus datos personales: decide para qué se usan. Emily Noralí Kohler, que desarrolló y mantiene el sistema Nexa, es la encargada del tratamiento: guarda y procesa los datos por cuenta de Loren y no puede usarlos para ningún otro fin. Lo acordaron por escrito, como exige el art. 25 de la Ley 25.326.',
  },
  {
    title: '2. Qué datos recopilamos y si es obligatorio darlos.',
    text: 'Al registrarte: nombre y correo electrónico (obligatorios), teléfono y género (opcionales) y tu contraseña, que se guarda cifrada. Sin nombre y correo no podemos crear tu cuenta. Al reservar: servicio, profesional, fecha y hora y estado del turno. De forma opcional: datos del servicio (tipo de piel, largo de cabello, diseño de referencia), si venís con acompañante y alergias (ver punto 7). Al pagar la seña: solo el identificador del pago. Los datos de tu tarjeta los procesa Mercado Pago y no llegan a Nexa. Si comprás productos: los productos, la dirección de entrega y tu teléfono. Datos técnicos: dirección IP, navegador y cookies de sesión, para mantener tu sesión y detectar fraude.',
  },
  {
    title: '3. Para qué los usamos.',
    text: 'Para gestionar tus turnos y compras, cobrar la seña, avisarte de cambios, detectar fraude y cumplir obligaciones fiscales. Usamos tu correo para enviarte recordatorios de tus turnos (unas 5 horas antes), avisos de cancelación o reprogramación y los mensajes de tu cuenta (por ejemplo, la recuperación de contraseña). No lo usamos para campañas ni publicidad, y no vendemos tus datos.',
  },
  {
    title: '4. Con quién los compartimos.',
    text: 'Con proveedores técnicos, solo para prestar el servicio: Supabase y Amazon Web Services (base de datos), Render y Vercel (servidores), Brevo (envío de correos) y Mercado Pago (recibe tu nombre, correo y el monto del pago; la seña se acredita directamente en la cuenta de Loren). Si en el futuro se activa el chatbot de WhatsApp, Meta recibiría tu teléfono y tus mensajes. Solo compartimos tus datos con una autoridad si una ley o una orden judicial lo exige.',
  },
  {
    title: '5. Transferencia internacional de datos.',
    text: 'Tus datos se guardan en servidores de Amazon Web Services en Estados Unidos (región us-east-1), a través de Supabase. Estados Unidos no figura entre los países que Argentina considera con nivel adecuado de protección de datos. Al registrarte y marcar la casilla de aceptación, das tu consentimiento expreso e informado para esa transferencia, que se hace solo para guardar y procesar tus datos. Si no estás de acuerdo, no podés registrarte.',
  },
  {
    title: '6. Cuánto tiempo los guardamos.',
    text: 'Tu perfil, mientras la cuenta esté activa; se anonimiza 90 días después de que la cancelés. Las alergias y observaciones, 12 meses desde el turno o hasta que revoques tu autorización. Los turnos y compras, 5 años por obligación fiscal, sin datos que te identifiquen si pediste la supresión. Los registros técnicos, 30 días. La sesión dura 15 minutos y se renueva por hasta 7 días.',
  },
  {
    title: '7. Datos de salud (alergias).',
    text: 'Una alergia o preferencia que indiques es una advertencia operativa para la profesional y no un diagnóstico. Es siempre opcional y no completarla no afecta tu reserva. Para guardarla te pedimos una autorización expresa en una casilla aparte, desmarcada de entrada, que queda registrada con fecha y hora para cada turno. Podés revocarla cuando quieras escribiendo a lorenestudiodebelleza@gmail.com.',
  },
  {
    title: '8. Menores de edad.',
    text: 'Nexa no guarda datos identificatorios de menores. Si una persona menor asiste al turno, la reserva la hace una persona adulta y el sistema solo registra que hay acompañante.',
  },
  {
    title: '9. Cookies.',
    text: 'Usamos cookies de sesión necesarias para que puedas ingresar: access_token (dura 15 minutos) y refresh_token (dura 7 días). Aunque el inicio de sesión con Google y Facebook está deshabilitado, las herramientas de esas empresas pueden estar cargadas en el sitio y colocar cookies propias en tu navegador (Google Analytics, Meta Pixel) hasta que se retiren; estamos trabajando en eso. Podés borrar las cookies desde tu navegador; si lo hacés, se cierra tu sesión.',
  },
  {
    title: '10. Seguridad.',
    text: 'Protegemos tus datos con contraseñas cifradas (bcrypt), conexiones seguras HTTPS, acceso según el rol de cada persona, límite de intentos de ingreso y copias de seguridad automáticas. Si ocurre un incidente que afecte tus datos, la encargada avisa a Loren dentro de las 24 horas. Ningún sistema es completamente seguro.',
  },
  {
    title: '11. Tus derechos.',
    text: 'Podés pedir: acceso (una copia de los datos tuyos que guardamos), rectificación o actualización (corregir o completar datos) y supresión (que los eliminemos). El acceso es gratuito a intervalos no menores de seis meses, salvo que acredites un interés legítimo. Plazos de respuesta: 10 días corridos para el acceso y 5 días hábiles para rectificar, actualizar o suprimir. La supresión anonimiza tu nombre, correo y teléfono. No podemos borrar los turnos y pagos, que se conservan sin datos tuyos por obligación fiscal. Cómo pedirlo: escribí a lorenestudiodebelleza@gmail.com desde el correo con el que te registraste, con el asunto «Derechos sobre mis datos». Para verificar tu identidad usamos tu correo o teléfono registrado, y no te pedimos foto del DNI. El ejercicio de estos derechos no tiene costo.',
  },
  {
    title: '12. Autoridad de control.',
    text: 'La Agencia de Acceso a la Información Pública es el órgano de control de la Ley 25.326 y tiene la atribución de atender las denuncias y reclamos de quienes resulten afectados en sus derechos por incumplimientos de la normativa de protección de datos personales.',
  },
  {
    title: '13. Cambios en esta política.',
    text: 'Si cambiamos esta política, publicamos la nueva versión con su fecha y te pedimos que la aceptes de nuevo. Guardamos la fecha, la hora y la versión que aceptaste.',
  },
]

export function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage title="Política de Privacidad">
      <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>
        {/* RF-08 — la versión que se graba al aceptar (users.terms_version) */}
        <p style={{ margin: 0, fontSize: '13px', color: '#777' }}>
          Versión {PRIVACY_POLICY_VERSION}. Última actualización: {UPDATED_AT}.
        </p>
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
