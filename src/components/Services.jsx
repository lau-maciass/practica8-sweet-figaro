import { CakeSlice, Coffee, CookingPot, Croissant, Sandwich, Star } from 'lucide-react'
import { business, mapsLinks } from '../data/business'
import { InstagramIcon } from './icons'
import SectionHeading from './SectionHeading'
import './Services.css'

const serviceIcons = {
  postres: CakeSlice,
  cafe: Coffee,
  chilaquiles: CookingPot,
  baguettes: Sandwich,
  crepas: Croissant,
}

export default function Services() {
  const { services, rating, contact } = business

  return (
    <section id="servicios" className="section services">
      <div className="container">
        <SectionHeading
          eyebrow="Nuestro menú"
          title="Lo que encuentras en Sweet Fígaro"
          text="Dulce o salado, para la tarde o la mañana del domingo: todo se prepara al momento."
        />

        <ul className="services__grid">
          {services.map((service, index) => {
            const Icon = serviceIcons[service.id]
            return (
              <li
                key={service.id}
                className={`service-card service-card--${service.id} reveal`}
                style={{ '--delay': `${index * 70}ms` }}
              >
                <span className="service-card__icon">
                  <Icon size={28} strokeWidth={1.6} />
                </span>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                {service.tags && (
                  <ul className="service-card__tags">
                    {service.tags.map((tag) => (
                      <li key={tag}>{tag}</li>
                    ))}
                  </ul>
                )}
              </li>
            )
          })}

          <li className="service-card service-card--cta reveal" style={{ '--delay': '350ms' }}>
            <h3>¿Qué hay de temporada?</h3>
            <p>Consulta las novedades y los postres disponibles en su Instagram.</p>
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" className="btn btn--light">
              <InstagramIcon size={18} /> {contact.instagramHandle}
            </a>
          </li>
        </ul>

        <a
          href={mapsLinks.open}
          target="_blank"
          rel="noopener noreferrer"
          className="rating-band reveal"
          aria-label={`Calificación de ${rating.score} de ${rating.max} con ${rating.reviews} opiniones en ${rating.source}. Abrir en Google Maps`}
        >
          <div className="rating-band__score">
            <strong>{rating.score}</strong>
            <div>
              <span className="rating-band__stars" aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <Star key={i} size={18} />
                ))}
              </span>
              <small>{rating.reviews} opiniones</small>
            </div>
          </div>
          <p>
            {rating.summary}
            <span>Calificación según {rating.source} · ver en el mapa →</span>
          </p>
        </a>
      </div>
    </section>
  )
}
