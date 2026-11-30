import { ArrowRight, MapPin, Phone, Star } from 'lucide-react'
import { business } from '../data/business'
import { images } from '../data/images'
import SmartImage from './SmartImage'
import { PawIcon } from './icons'
import './Hero.css'

export default function Hero() {
  const { rating, contact, location } = business

  return (
    <section id="inicio" className="hero">
      <div className="hero__blob hero__blob--one" aria-hidden="true" />
      <div className="hero__blob hero__blob--two" aria-hidden="true" />

      <div className="container hero__grid">
        <div className="hero__content">
          <span className="hero__eyebrow">
            <PawIcon size={14} /> {business.category} · {business.city}
          </span>
          <h1>
            {business.name.split(' ')[0]} <em>{business.name.split(' ').slice(1).join(' ')}</em>
          </h1>
          <p className="hero__lead">{business.heroText}</p>

          <div className="hero__actions">
            <a href="#servicios" className="btn btn--primary btn--lg">
              Ver lo que ofrecemos <ArrowRight size={18} />
            </a>
            <a href="#contacto" className="btn btn--ghost btn--lg">
              <Phone size={18} /> Contactar
            </a>
          </div>

          <ul className="hero__facts">
            <li>
              <Star size={16} className="hero__star" />
              <span>
                <strong>{rating.score}</strong> de {rating.max} · {rating.reviews} opiniones en {rating.source}
              </span>
            </li>
            <li>
              <MapPin size={16} />
              <span>{location.neighborhood}, {location.city}</span>
            </li>
          </ul>
        </div>

        <div className="hero__visual">
          {/* Imagen principal: cámbiala en src/data/images.js (images.hero) */}
          <SmartImage image={images.hero} className="hero__image" loading="eager" />
          <a href={contact.phoneHref} className="hero__card hero__card--phone">
            <span className="hero__card-icon"><Phone size={18} /></span>
            <span>
              <small>Llámanos</small>
              <strong>{contact.phoneDisplay}</strong>
            </span>
          </a>
          <div className="hero__card hero__card--tag" aria-hidden="true">
            Todo se prepara al momento ☕
          </div>
        </div>
      </div>
    </section>
  )
}
