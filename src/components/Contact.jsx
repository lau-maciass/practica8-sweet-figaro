import { ArrowUpRight, MapPin, Phone } from 'lucide-react'
import { business, fullAddress, mapsLinks } from '../data/business'
import { InstagramIcon } from './icons'
import SectionHeading from './SectionHeading'
import ContactForm from './ContactForm'
import './Contact.css'

export default function Contact() {
  const { contact } = business

  // Solo se muestran los medios de contacto proporcionados (no hay sitio web propio).
  const channels = [
    {
      id: 'phone',
      icon: Phone,
      label: 'Teléfono',
      value: contact.phoneDisplay,
      href: contact.phoneHref,
      hint: 'Toca para llamar',
    },
    {
      id: 'instagram',
      icon: InstagramIcon,
      label: 'Instagram',
      value: contact.instagramHandle,
      href: contact.instagramUrl,
      hint: 'Ver publicaciones',
      external: true,
    },
    {
      id: 'address',
      icon: MapPin,
      label: 'Dirección',
      value: fullAddress,
      href: mapsLinks.open,
      hint: 'Abrir en Google Maps',
      external: true,
    },
  ]

  return (
    <section id="contacto" className="section contact">
      <div className="container">
        <SectionHeading
          eyebrow="Contacto"
          title="Hablemos de antojos"
          text="Llámanos, síguenos en Instagram o envíanos un mensaje con el formulario."
        />

        <div className="contact__grid">
          <ul className="contact__channels">
            {channels.map(({ id, icon: Icon, label, value, href, hint, external }, index) => (
              <li key={id} className="reveal" style={{ '--delay': `${index * 80}ms` }}>
                <a
                  href={href}
                  className={`channel-card channel-card--${id}`}
                  {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                >
                  <span className="channel-card__icon">
                    <Icon size={22} />
                  </span>
                  <span className="channel-card__body">
                    <small>{label}</small>
                    <strong>{value}</strong>
                    <em>{hint}</em>
                  </span>
                  <ArrowUpRight size={20} className="channel-card__arrow" />
                </a>
              </li>
            ))}
          </ul>

          <ContactForm />
        </div>
      </div>
    </section>
  )
}
