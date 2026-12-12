import { useEffect, useState } from "react";
import { Card, Col, Container, Row, Spinner } from "react-bootstrap";
import {Link, useParams } from "react-router"
import {
    FiSun, FiCloud, FiCloudRain, FiCloudDrizzle, FiCloudSnow, FiCloudLightning,
    FiWind, FiDroplet, FiThermometer,
    FiSunrise, FiSunset, FiCloudOff, FiHeart,
    FiMapPin,
} from "react-icons/fi"
import FavoritesRow from "./RowPreferiti";
import ForecastChart from "./GraficoPrevisioni";

const weatherIcons = {
    Thunderstorm: FiCloudLightning,
    Drizzle: FiCloudDrizzle,
    Rain: FiCloudRain,
    Snow: FiCloudSnow,
    Clear: FiSun,
    Clouds: FiCloud,
    Mist: FiCloud,
    Smoke: FiCloud,
    Haze: FiCloud,
    Fog: FiCloud,
    Sand: FiCloud,
    Dust: FiCloud,
    Ash: FiCloudSnow,
    Squall: FiWind,
    Tornado: FiWind,
};

const WeatherDetail = ({getCityWeather, isLoading, cityWeather, addFavorite, removeFavorite, favorites}) => {
    const { city } = useParams()
 
    console.log(city);
  

    useEffect(() => {
        getCityWeather(city)
    }, [city])

    const formatTime = (timestamp) => {
        if (!timestamp) return "";
        return new Date(timestamp * 1000).toLocaleTimeString("it-IT", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const WeatherIcon = cityWeather ? (weatherIcons[cityWeather.weather[0].main] || FiCloud) : FiCloud;

    // La città attuale è già nei preferiti?
    const isFavorite = cityWeather && favorites?.some(p => p.name === cityWeather.name)

    const toggleFavorite = () => {
        if (!cityWeather) return
        isFavorite ? removeFavorite(cityWeather) : addFavorite(cityWeather)
    }

    return <>
    {isLoading && (
        <div className="loading-wrap">
            <Spinner animation="border" role="status" />
            <span className="text-muted-custom">Caricamento meteo…</span>
        </div>
    )}

    {!cityWeather && !isLoading && (
        <div className="not-found-msg">
            <FiCloudOff size={36} className="mb-3" />
            <p>Città non trovata</p>
        </div>
    )}

        <Container className="py-4">
            <Row className="g-4">
                {cityWeather && <>
                        <h6 className="detail-grid-title">Condizioni attuali</h6>
                    <Col sm={12} md={8}>
                        <Row className="g-3">
                            <Col sm={12} md={6}>
                                <Card className="stat-card">
                                    <p className="stat-label"><FiWind size={15} /> Vento</p>
                                    <p className="stat-value">{cityWeather.wind.speed} Km/h</p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card className="stat-card">
                                    <p className="stat-label"><FiDroplet size={15} /> Umidità</p>
                                    <p className="stat-value">{cityWeather.main.humidity}%</p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card className="stat-card">
                                    <p className="stat-label"><FiThermometer size={15} /> Temp Min</p>
                                    <p className="stat-value">{cityWeather.main.temp_min}°</p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card className="stat-card">
                                    <p className="stat-label"><FiThermometer size={15} /> Temp Max</p>
                                    <p className="stat-value">{cityWeather.main.temp_max}°</p>
                                </Card>
                            </Col>
                        </Row>
                        <ForecastChart cityWeather={cityWeather}/>
                    </Col>
                    <Col sm={12} md={4}>
                        <Card className="detail-hero">
                            <div className="hero-top">
                                <p className="country mb-0">{cityWeather.sys.country}</p>
                                <button
                                    className={`fav-toggle ${isFavorite ? "active" : ""}`}
                                    onClick={toggleFavorite}
                                    aria-label={isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
                                    title={isFavorite ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
                                >
                                    <FiHeart size={16} fill={isFavorite ? "currentColor" : "none"} />
                                    <span>{isFavorite ? "Nei preferiti" : "Aggiungi"}</span>
                                </button>
                            </div>
                            <h2 className="city-name">{cityWeather.name}</h2>
                            <div className="weather-icon"><WeatherIcon size={72} strokeWidth={1.5} /></div>
                            <div className="temp">{Math.round(cityWeather.main.temp)}°C</div>
                            <p className="weather-desc">{cityWeather.weather[0].description}</p>
                        </Card>
                        <h6 className="detail-grid-title mt-4 mb-3">Alba e tramonto</h6>
                        <Card className="sun-card mb-3">
                            <FiSunrise size={30} className="sun-icon" />
                            <div>
                                <div className="sun-label">Alba</div>
                                <div className="sun-time">{formatTime(cityWeather.sys.sunrise)}</div>
                            </div>
                        </Card>
                        <Card className="sun-card">
                            <FiSunset size={30} className="sun-icon" />
                            <div>
                                <div className="sun-label">Tramonto</div>
                                <div className="sun-time">{formatTime(cityWeather.sys.sunset)}</div>
                            </div>
                        </Card>
                    </Col>
                    <FavoritesRow favorites={favorites}/>
                </>}
            </Row>
        </Container>
    </>
}
export default WeatherDetail
