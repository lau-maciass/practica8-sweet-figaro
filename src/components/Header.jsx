import { useEffect, useState } from 'react'
import { Menu, X, MessageCircleHeart } from 'lucide-react'
import { business, navLinks } from '../data/business'
import { useActiveSection, useScrolled } from '../hooks/useScrollEffects'
import { CatCupLogo } from './icons'
import './Header.css'

const sectionIds = navLinks.map((link) => link.id)

export default function Header() {
  const [open, setOpen] = useState(false)
  const scrolled = useScrolled()
  const active = useActiveSection(sectionIds)

  // Cierra el menú móvil con Escape y bloquea el scroll del fondo mientras está abierto
  useEffect(() => {
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = open ? 'hidden' : ''
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const close = () => setOpen(false)

  return (
    <header className={`site-header ${scrolled || open ? 'site-header--solid' : ''}`}>
      <div className="container site-header__inner">
        <a href="#inicio" className="brand" onClick={close} aria-label={`${business.name}, ir al inicio`}>
          <CatCupLogo size={42} className="brand__logo" />
          <span className="brand__text">
            <strong>{business.name}</strong>
            <small>{business.category}</small>
          </span>
        </a>

        <nav id="main-nav" className={`main-nav ${open ? 'main-nav--open' : ''}`} aria-label="Navegación principal">
          <ul>
            {navLinks.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={active === link.id ? 'is-active' : ''}
                  aria-current={active === link.id ? 'true' : undefined}
                  onClick={close}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <a href="#formulario" className="btn btn--primary main-nav__cta" onClick={close}>
            <MessageCircleHeart size={18} /> Escríbenos
          </a>
        </nav>

        <button
          type="button"
          className="menu-toggle"
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>
    </header>
  )
}
