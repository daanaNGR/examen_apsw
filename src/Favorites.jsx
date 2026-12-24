import React from 'react'
import { Link } from 'react-router-dom'
import { services } from './services'
import ServiceCard from './ServiceCard'
import { useFavorites } from './FavoritesContext'

export default function Favorites() {
  const { favoriteIds, removeFavorite } = useFavorites()
  const saved = services.filter(item => favoriteIds.includes(item.id))

  return (
    <>
      <h1>Servicii favorite</h1>
      {!saved.length ? (
        <>
          <p>Nu ai niciun serviciu salvat la favorite.</p>
          <Link to="/">Înapoi la catalog</Link>
        </>
      ) : (
        <div className="grid">
          {saved.map(item => (
            <div key={item.id}>
              <ServiceCard service={item} />
              <button type="button" onClick={() => removeFavorite(item.id)}>
                Elimină din favorite
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  )
}
