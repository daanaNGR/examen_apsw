import React from 'react'
import { Link } from 'react-router-dom'
import { Car, IdCard, GraduationCap, ArrowRight } from 'lucide-react'
import { useFavorites } from './FavoritesContext'

const icons = { Acte: IdCard, Transport: Car, 'Educație': GraduationCap }

export default function ServiceCard({ service, children }) {
  const Icon = icons[service.category] || IdCard
  const { isFavorite, toggleFavorite } = useFavorites()
  const saved = isFavorite(service.id)

  return <article>
    <div className="tag"><Icon size={22}/>{service.category}</div>
    <h3>{service.title}</h3>
    <p>{service.description}</p>
    <div className="bottom">
      <span>{service.fee === 0 ? 'Gratuit' : service.fee + ' lei'}</span>
      <Link to={'/servicii/' + service.id}>Detalii <ArrowRight size={17}/></Link>
    </div>
    <button type="button" onClick={() => toggleFavorite(service.id)}>
      {saved ? 'Elimină din favorite' : 'Adaugă la favorite'}
    </button>
    {children}
  </article>
}
