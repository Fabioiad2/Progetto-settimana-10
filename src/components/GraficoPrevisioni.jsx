import { useEffect, useState } from "react"
import { Card, Spinner } from "react-bootstrap"
import { Line } from "react-chartjs-2"
import { Chart as ChartJS, CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend } from "chart.js"
import { API_KEY } from "../../config"

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Legend)

const ForecastChart = ({ cityWeather }) => {
    const [forecast, setForecast] = useState(null)
    const [isLoading, setIsLoading] = useState(false)
    const [hasError, setHasError] = useState(false)
    const { lat, lon } = cityWeather.coord

    useEffect(() => {
        const controller = new AbortController()

        const getForecast = async () => {
            try {
                setIsLoading(true)
                setHasError(false)
                setForecast(null)
                const response = await fetch(`https://api.openweathermap.org/data/2.5/forecast?lat=${lat}&lon=${lon}&units=metric&lang=it&appid=${API_KEY}`, { signal: controller.signal })
                if (!response.ok) throw new Error('Errore nel caricamento delle previsioni')
                const data = await response.json()
                setForecast(data)
            } catch (err) {
                if (err.name !== 'AbortError') {
                    setHasError(true)
                    console.error(err)
                }
            } finally {
                if (!controller.signal.aborted) setIsLoading(false)
            }
        }

        getForecast()
        return () => controller.abort() // annulla la richiesta se cambia città
    }, [lat, lon])

    // L'API restituisce il fuso della città come differenza in secondi da UTC
    const formatDate = (timestamp) => {
        const date = new Date((timestamp + forecast.city.timezone) * 1000)
        return date.toLocaleString('it-IT', { timeZone: 'UTC', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' })
    }

    const chartData = forecast && {
        labels: forecast.list.map(p => formatDate(p.dt)),
        datasets: [{
            label: 'Temperatura (°C)',
            data: forecast.list.map(p => p.main.temp),
            borderColor: '#4fc3f7',
            backgroundColor: '#4fc3f7',
            tension: 0.3,
        }],
    }

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: { legend: { labels: { color: '#eaf2f8' } } },
        scales: {
            x: { ticks: { color: '#9fb3c8', maxTicksLimit: 8 }, grid: { color: 'rgba(255, 255, 255, 0.08)' } },
            y: { ticks: { color: '#9fb3c8', callback: value => `${value}°` }, grid: { color: 'rgba(255, 255, 255, 0.08)' } },
        },
    }

    return <>
        <h6 className="detail-grid-title mt-4">Previsioni temperatura</h6>
        <Card className="forecast-card">
            {isLoading && <div className="text-muted-custom"><Spinner animation="border" size="sm" /> Caricamento previsioni…</div>}
            {hasError && <p className="text-muted-custom mb-0">Impossibile caricare le previsioni.</p>}
            {forecast && forecast.list.length === 0 && <p className="text-muted-custom mb-0">Nessuna previsione disponibile.</p>}
            {forecast && forecast.list.length > 0 && <>
                <p className="text-muted-custom">Prossimi 5 giorni · dati ogni 3 ore · ora locale</p>
                <div className="forecast-chart"><Line data={chartData} options={options} aria-label={`Previsioni della temperatura per ${cityWeather.name}`} role="img" /></div>
            </>}
        </Card>
    </>
}

export default ForecastChart
