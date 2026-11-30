import { GraduationCap, ImageOff, Phone } from 'lucide-react'
import { academic, business, navLinks } from '../data/business'
import { hasPublicFile } from '../utils/assets'
import { CatCupLogo, InstagramIcon } from './icons'
import MonthCalendar from './MonthCalendar'
import './Footer.css'

export default function Footer() {
  const { contact } = business
  const hasLogo = hasPublicFile(academic.logoFile)

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <a href="#inicio" className="brand brand--light">
            <CatCupLogo size={40} className="brand__logo" />
            <span className="brand__text">
              <strong>{business.name}</strong>
              <small>{business.category}</small>
            </span>
          </a>
          <p>{business.city}</p>
          <div className="site-footer__social">
            <a href={contact.phoneHref} aria-label={`Llamar al ${contact.phoneDisplay}`}>
              <Phone size={18} />
            </a>
            <a href={contact.instagramUrl} target="_blank" rel="noopener noreferrer" aria-label="Instagram de Sweet Fígaro">
              <InstagramIcon size={18} />
            </a>
          </div>
          <nav aria-label="Enlaces del pie de página">
            <ul className="site-footer__links">
              {navLinks.map((link) => (
                <li key={link.id}>
                  <a href={`#${link.id}`}>{link.label}</a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="site-footer__academic">
          <h2>
            <GraduationCap size={18} /> Proyecto académico
          </h2>
          <dl>
            <div>
              <dt>Nombre del alumno</dt>
              <dd>{academic.student}</dd>
            </div>
            <div>
              <dt>Materia</dt>
              <dd>{academic.subject}</dd>
            </div>
            <div>
              <dt>Profesor</dt>
              <dd>{academic.teacher}</dd>
            </div>
          </dl>

          {/* Logo de CUCEI: coloca el archivo en public/logo-cucei.png y reinicia el servidor */}
          <div className="site-footer__logo">
            {hasLogo ? (
              <img src={`/${academic.logoFile}`} alt="Logotipo de CUCEI" />
            ) : (
              <div className="logo-slot" role="img" aria-label="Espacio reservado para el logo de CUCEI">
                <ImageOff size={20} />
                <span>
                  Espacio para el logo de CUCEI
                  <code>public/{academic.logoFile}</code>
                </span>
              </div>
            )}
          </div>
        </div>

        <div className="site-footer__calendar">
          <h2>Calendario</h2>
          <MonthCalendar />
        </div>
      </div>

      <div className="container site-footer__bottom">
        <p>
          © {new Date().getFullYear()} {business.name}. Sitio web elaborado como práctica universitaria.
        </p>
        <p>Las imágenes marcadas como “ilustrativas” son temporales.</p>
      </div>
    </footer>
  )
}
