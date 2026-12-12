import { useEffect, useState } from "react";
import { Card, Col, Container, Row, Spinner } from "react-bootstrap";
import {Link, useParams } from "react-router"
import {
    FiSun, FiCloud, FiCloudRain, FiCloudDrizzle, FiCloudSnow, FiCloudLightning,
    FiWind, FiDroplet, FiThermometer,
    FiSunrise, FiSunset, FiCloudOff, FiHeart,
    FiMapPin,
} from "react-icons/fi"
import RowPreferiti from "./RowPreferiti";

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

const DetailMeteo = ({getDetailCity, isLoading, cityMeteo, addPreferito, removePreferito, preferiti}) => {
    const { city } = useParams()
 
    console.log(city);
  

    useEffect(() => {
        getDetailCity(city)
    }, [city])

    const formatTime = (timestamp) => {
        if (!timestamp) return "";
        return new Date(timestamp * 1000).toLocaleTimeString("it-IT", {
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    const WeatherIcon = cityMeteo ? (weatherIcons[cityMeteo.weather[0].main] || FiCloud) : FiCloud;

    // La città attuale è già nei preferiti?
    const isFav = cityMeteo && preferiti?.some(p => p.name === cityMeteo.name)

    const togglePreferito = () => {
        if (!cityMeteo) return
        isFav ? removePreferito(cityMeteo) : addPreferito(cityMeteo)
    }

    return <>
    {isLoading && (
        <div className="loading-wrap">
            <Spinner animation="border" role="status" />
            <span className="text-muted-custom">Caricamento meteo…</span>
        </div>
    )}

    {!cityMeteo && !isLoading && (
        <div className="not-found-msg">
            <FiCloudOff size={36} className="mb-3" />
            <p>Città non trovata</p>
        </div>
    )}

        <Container className="py-4">
            <Row className="g-4">
                {cityMeteo && <>
                    <Col sm={12} md={8}>
                        <h6 className="detail-grid-title">Condizioni attuali</h6>
                        <Row className="g-3">
                            <Col sm={12} md={6}>
                                <Card className="stat-card">
                                    <p className="stat-label"><FiWind size={15} /> Vento</p>
                                    <p className="stat-value">{cityMeteo.wind.speed} Km/h</p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card className="stat-card">
                                    <p className="stat-label"><FiDroplet size={15} /> Umidità</p>
                                    <p className="stat-value">{cityMeteo.main.humidity}%</p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card className="stat-card">
                                    <p className="stat-label"><FiThermometer size={15} /> Temp Min</p>
                                    <p className="stat-value">{cityMeteo.main.temp_min}°</p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card className="stat-card">
                                    <p className="stat-label"><FiThermometer size={15} /> Temp Max</p>
                                    <p className="stat-value">{cityMeteo.main.temp_max}°</p>
                                </Card>
                            </Col>
                        </Row>
                    </Col>
                    <Col sm={12} md={4}>
                        <Card className="detail-hero">
                            <div className="hero-top">
                                <p className="country mb-0">{cityMeteo.sys.country}</p>
                                <button
                                    className={`fav-toggle ${isFav ? "active" : ""}`}
                                    onClick={togglePreferito}
                                    aria-label={isFav ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
                                    title={isFav ? "Rimuovi dai preferiti" : "Aggiungi ai preferiti"}
                                >
                                    <FiHeart size={16} fill={isFav ? "currentColor" : "none"} />
                                    <span>{isFav ? "Nei preferiti" : "Aggiungi"}</span>
                                </button>
                            </div>
                            <h2 className="city-name">{cityMeteo.name}</h2>
                            <div className="weather-icon"><WeatherIcon size={72} strokeWidth={1.5} /></div>
                            <div className="temp">{Math.round(cityMeteo.main.temp)}°C</div>
                            <p className="weather-desc">{cityMeteo.weather[0].description}</p>
                        </Card>
                        <h6 className="detail-grid-title mt-4 mb-3">Alba e tramonto</h6>
                        <Card className="sun-card mb-3">
                            <FiSunrise size={30} className="sun-icon" />
                            <div>
                                <div className="sun-label">Alba</div>
                                <div className="sun-time">{formatTime(cityMeteo.sys.sunrise)}</div>
                            </div>
                        </Card>
                        <Card className="sun-card">
                            <FiSunset size={30} className="sun-icon" />
                            <div>
                                <div className="sun-label">Tramonto</div>
                                <div className="sun-time">{formatTime(cityMeteo.sys.sunset)}</div>
                            </div>
                        </Card>
                    </Col>
                    <RowPreferiti preferiti={preferiti}/>
                </>}
            </Row>
        </Container>
    </>
}
export default DetailMeteo