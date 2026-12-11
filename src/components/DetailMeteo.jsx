import { useEffect, useState } from "react";
import { Button, Card, Col, Container, Row, Spinner } from "react-bootstrap";
import { useNavigate, useParams } from "react-router"

const DetailMeteo = ({getDetailCity, isLoading, cityMeteo}) => {
    const { city } = useParams()
 
    console.log(city);
    const navigate = useNavigate()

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

   

 
  
    return <>
    {!cityMeteo && 'non trovato'}
        {isLoading && <Spinner animation="border" />}
       

        <Container>
            <Row>
                {cityMeteo && <>
                    <Col sm={12} md={8}>
                        <Row>
                            <Col sm={12} md={6}>
                                <Card><h4>Vento</h4>
                                    <p>{cityMeteo.wind.speed}Km/h</p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card><h4>Umidità</h4>
                                    <p>{cityMeteo.main.humidity}%</p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card><h4>Temp Min</h4>
                                    <p>
                                        {cityMeteo.main.temp_min}
                                    </p>
                                </Card>
                            </Col>
                            <Col sm={12} md={6}>
                                <Card><h4>Temp Max</h4>
                                    <p>
                                        {cityMeteo.main.temp_min}
                                    </p>
                                </Card>
                            </Col>

                        </Row>
                    </Col>
                    <Col sm={12} md={4}>
                        <h2>
                            {cityMeteo.name}
                        </h2>
                        <p>
                            {cityMeteo.sys.country}
                        </p>
                        <p>{cityMeteo.main.temp} °C</p>
                        <p>{cityMeteo.weather[0].main}</p>
                        <p>{cityMeteo.weather[0].description}</p>
                        <h2>Alba e tramonto</h2>
                        <Card>Alba:{formatTime(cityMeteo.sys.sunrise)}</Card>
                        <Card>Tramonto:{formatTime(cityMeteo.sys.sunset)}</Card>

                    </Col>
                </>}
            </Row>
        </Container>
    </>
}
export default DetailMeteo