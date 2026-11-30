import { Clock, Moon, Sun } from 'lucide-react'
import { business } from '../data/business'
import { images } from '../data/images'
import SectionHeading from './SectionHeading'
import SmartImage from './SmartImage'
import './Schedule.css'

export default function Schedule() {
  // Solo se usa para resaltar el día de hoy en la lista; no se calculan horarios.
  const today = new Date().getDay()

  return (
    <section id="horarios" className="section schedule">
      <div className="container schedule__grid">
        <div className="schedule__intro">
          <SectionHeading
            eyebrow="Horarios"
            title="¿Cuándo pasar por un café?"
            text="Tardes de lunes a sábado (excepto martes) y mañanas de domingo."
            align="left"
            light
          />
          {/* Imagen de horarios: cámbiala en src/data/images.js (images.coffee) */}
          <SmartImage image={images.coffee} className="schedule__image reveal" />
        </div>

        <ol className="schedule__list reveal">
          {business.schedule.map((item) => {
            const isToday = item.day === today
            const isClosed = !item.hours
            const Icon = isClosed ? Moon : item.day === 0 ? Sun : Clock
            return (
              <li
                key={item.day}
                className={`schedule__row ${isToday ? 'is-today' : ''} ${isClosed ? 'is-closed' : ''}`}
              >
                <span className="schedule__day">
                  <Icon size={18} />
                  {item.label}
                  {isToday && <span className="schedule__today">Hoy</span>}
                </span>
                <span className="schedule__hours">{isClosed ? 'Cerrado' : item.hours}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
