import { useEffect, useState } from "react"
import { Card, Col, Container, Row } from "react-bootstrap"
import { Link } from "react-router"
import { FiGlobe, FiMapPin } from "react-icons/fi"
const Home = ({preferiti})=>{
    

    return <>
       <Container>
            <Row className="g-4">
                <Col xs={12}>
                    <h3 className="section-title">I tuoi preferiti</h3>
                </Col>
                {!preferiti && (
                    <Col xs={12}>
                        <Card>
                            <div className="empty-state p-4">
                                <FiGlobe size={20} className="me-2" />
                                Non ci sono preferiti — cerca una città per iniziare!
                            </div>
                        </Card>
                    </Col>
                )}
                {preferiti && preferiti.map(p=>(
                <Col sm={12} md={4}>
                    <Link key={p.id}  to={`/meteo/${p.name}`}>
                    <Card className="fav-card">
                        <h4><FiMapPin size={16} className="me-2 fav-pin" />{p.name}</h4>
                    </Card>
                
                    </Link>
                </Col>
                ))}
            </Row>
       </Container>
    </>
}

export default Home