import { Camera, Heart, Rainbow, Sparkles } from 'lucide-react'
import { business } from '../data/business'
import { images } from '../data/images'
import SectionHeading from './SectionHeading'
import SmartImage from './SmartImage'
import './About.css'

const highlightIcons = { fresh: Sparkles, cozy: Heart, photo: Camera, pride: Rainbow }

export default function About() {
  return (
    <section id="nosotros" className="section about">
      <div className="container about__grid">
        <div className="about__media reveal">
          {/* Imágenes de "Nosotros": cámbialas en src/data/images.js (aboutMain y aboutDetail) */}
          <SmartImage image={images.aboutMain} className="about__img about__img--main" />
          <SmartImage image={images.aboutDetail} className="about__img about__img--detail" showBadge={false} />
          <div className="about__stamp" aria-hidden="true">
            <span>hecho</span>
            <strong>al momento</strong>
          </div>
        </div>

        <div className="about__content">
          <SectionHeading eyebrow="Nosotros" title="Un rincón dulce, con café y gatitos" align="left" />
          {business.about.map((paragraph) => (
            <p key={paragraph.slice(0, 20)} className="about__text reveal">
              {paragraph}
            </p>
          ))}

          <ul className="about__highlights">
            {business.highlights.map((item, index) => {
              const Icon = highlightIcons[item.id]
              return (
                <li key={item.id} className="about__highlight reveal" style={{ '--delay': `${index * 80}ms` }}>
                  <span className={`about__icon about__icon--${item.id}`}>
                    <Icon size={20} />
                  </span>
                  <div>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </div>
                </li>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
