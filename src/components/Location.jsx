import { ExternalLink, MapPin, Navigation } from 'lucide-react'
import { business, mapsLinks } from '../data/business'
import SectionHeading from './SectionHeading'
import './Location.css'

export default function Location() {
  const { location } = business

  return (
    <section id="ubicacion" className="section location">
      <div className="container">
        <SectionHeading
          eyebrow="Ubicación"
          title="Visítanos en Jardines del Sauz"
          text="Encuéntranos en Guadalajara, Jalisco."
        />

        <div className="location__grid reveal">
          <div className="location__map">
            <iframe
              title={`Mapa de ubicación de ${business.name}`}
              src={mapsLinks.embed}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
          </div>

          <aside className="location__card">
            <span className="location__pin">
              <MapPin size={26} />
            </span>
            <h3>{business.name}</h3>
            <address>
              {location.street}
              <br />
              {location.neighborhood}
              <br />
              {location.postalCode} {location.city}
            </address>

            <div className="location__actions">
              <a href={mapsLinks.open} target="_blank" rel="noopener noreferrer" className="btn btn--primary">
                <ExternalLink size={18} /> Abrir en Google Maps
              </a>
              <a href={mapsLinks.directions} target="_blank" rel="noopener noreferrer" className="btn btn--ghost">
                <Navigation size={18} /> Cómo llegar
              </a>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}
