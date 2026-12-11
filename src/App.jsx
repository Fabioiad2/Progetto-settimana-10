import {useEffect, useState } from 'react'
import './App.css'
import { BrowserRouter, Route, Routes } from 'react-router'
import Home from './components/Home'
import DetailMeteo from './components/DetailMeteo'
import Layout from './components/Layout'
import { API_KEY } from '../config'
import NotFound from './components/NotFound'

function App() {
  const [isLoading, setIsLoading] = useState(false)
  const [cityMeteo, setCityMeteo] = useState(null)
  const [search, setSearch] = useState(null)
     

   const getDetailCity = async (cityName) => {
        try {
            setIsLoading(true)
            const response = await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${cityName}&units=metric&lang=it&appid=${API_KEY}`)
            if (!response.ok) {
                throw new Error('Error')
            }
            const data = await response.json()
            console.log(data);
            setCityMeteo(data)


        } catch (err) {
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
      <Route  element={<Layout setSearch={setSearch} search={search}/>}>
      <Route index  element={<Home/>} />
      <Route path="/meteo/:city" element={<DetailMeteo cityMeteo={cityMeteo} isLoading={isLoading} getDetailCity={getDetailCity}/>} />
      <Route path='*' element={<NotFound/>}></Route>
      </Route>
    </Routes>
  </BrowserRouter>
    </>
  )
}

export default App
