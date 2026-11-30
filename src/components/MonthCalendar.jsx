import { useMemo, useState } from 'react'
import { ChevronLeft, ChevronRight } from 'lucide-react'

const WEEKDAYS = ['L', 'M', 'M', 'J', 'V', 'S', 'D']
const WEEKDAY_NAMES = ['lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado', 'domingo']

const monthFormatter = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric' })
const fullDateFormatter = new Intl.DateTimeFormat('es-MX', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })

/** Calendario mensual con el día de hoy resaltado y navegación entre meses. */
export default function MonthCalendar() {
  const today = new Date()
  const [view, setView] = useState({ year: today.getFullYear(), month: today.getMonth() })

  const cells = useMemo(() => {
    const first = new Date(view.year, view.month, 1)
    const daysInMonth = new Date(view.year, view.month + 1, 0).getDate()
    const offset = (first.getDay() + 6) % 7 // semana inicia en lunes
    return [
      ...Array.from({ length: offset }, () => null),
      ...Array.from({ length: daysInMonth }, (_, i) => i + 1),
    ]
  }, [view])

  const move = (delta) =>
    setView(({ year, month }) => {
      const date = new Date(year, month + delta, 1)
      return { year: date.getFullYear(), month: date.getMonth() }
    })

  const isCurrentMonth = view.year === today.getFullYear() && view.month === today.getMonth()
  const rawTitle = monthFormatter.format(new Date(view.year, view.month, 1))
  const title = rawTitle.charAt(0).toUpperCase() + rawTitle.slice(1)

  return (
    <div className="calendar" aria-label="Calendario">
      <div className="calendar__header">
        <button type="button" onClick={() => move(-1)} aria-label="Mes anterior">
          <ChevronLeft size={18} />
        </button>
        <strong aria-live="polite">{title}</strong>
        <button type="button" onClick={() => move(1)} aria-label="Mes siguiente">
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="calendar__grid" role="grid">
        {WEEKDAYS.map((day, i) => (
          <abbr key={WEEKDAY_NAMES[i]} title={WEEKDAY_NAMES[i]} className="calendar__weekday">
            {day}
          </abbr>
        ))}
        {cells.map((day, index) =>
          day ? (
            <span
              key={`d-${day}`}
              className={`calendar__day ${isCurrentMonth && day === today.getDate() ? 'is-today' : ''}`}
              aria-current={isCurrentMonth && day === today.getDate() ? 'date' : undefined}
            >
              {day}
            </span>
          ) : (
            <span key={`e-${index}`} className="calendar__day calendar__day--empty" aria-hidden="true" />
          ),
        )}
      </div>

      <div className="calendar__footer">
        <span>Hoy: {fullDateFormatter.format(today)}</span>
        {!isCurrentMonth && (
          <button type="button" onClick={() => setView({ year: today.getFullYear(), month: today.getMonth() })}>
            Volver a hoy
          </button>
        )}
      </div>
    </div>
  )
}
