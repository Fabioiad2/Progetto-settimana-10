import {useEffect, useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './components/Home'
import WeatherDetail from './components/DetailMeteo'
import Layout from './components/Layout'
import { API_KEY } from '../config'
import NotFound from './components/NotFound'

function App() {
  const [isLoading, setIsLoading] = useState(false)
  const [cityWeather, setCityWeather] = useState(null)
  const [search, setSearch] = useState('') // stringa vuota = input controlled e valido
  // Stato iniziale letto da localStorage (una sola volta, al primo render)
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem('preferiti')
      const parsed = savedFavorites ? JSON.parse(savedFavorites) : []
      // sicurezza: se in localStorage c'è un dato vecchio/corrotto, riparti da []
      return Array.isArray(parsed) ? parsed : []
    } catch {
      return [] // JSON corrotto → ripartiamo da lista vuota
    }
  })

  // Aggiunge un preferito senza duplicati (per nome)
  const addFavorite = (obj) => {
    setFavorites(prev => {
      const alreadyExists = prev.some(p => p.name === obj.name)
      if (alreadyExists) return prev // già presente: mantieni lo stato attuale
      return [...prev, obj] // spread dell'array: vecchi elementi + il nuovo
    })
  }

  // Rimuove un preferito per nome
  const removeFavorite = (obj) => {
    setFavorites(prev => prev.filter(p => p.name !== obj.name))
  }

  // Salva automaticamente su localStorage ad ogni cambio di 'preferiti'
  useEffect(() => {
    localStorage.setItem('preferiti', JSON.stringify(favorites))
  }, [favorites])

   const getCityWeather = async (cityName) => {
        try {
            setIsLoading(true)
            setCityWeather(null) // azzera i dati vecchi: se la fetch fallisce, la UI mostrerà "Città non trovata"
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&lang=it&appid=${API_KEY}`)
            if (!response.ok) {
                throw new Error('Error')
            }
            const data = await response.json()
            setCityWeather(data)


        } catch (err) {
            setCityWeather(null) // rete/errore → stesso comportamento: stato vuoto, UI gestisce il "non trovato"
            console.error(err)
        }
        finally {
            setIsLoading(false)
        }
    }

  return (
    <>
  <BrowserRouter>
    <Routes>
      <Route  element={<Layout favorites={favorites} setSearch={setSearch} search={search}/>}>
      <Route index  element={<Home favorites={favorites}/>} />
      <Route path="/meteo/:city" element={<WeatherDetail  addFavorite={addFavorite} removeFavorite={removeFavorite} favorites={favorites} cityWeather={cityWeather} isLoading={isLoading} getCityWeather={getCityWeather}/>} />
      <Route path='*' element={<NotFound/>}></Route>
      </Route>
    </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
