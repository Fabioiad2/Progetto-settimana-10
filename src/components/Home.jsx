import { useEffect, useState } from "react"
import { Card, Col, Container, Row } from "react-bootstrap"
import { Link } from "react-router"
const Home = ({preferiti})=>{
    

    return <>
       <Container>
            <Row>
                {!preferiti && <h2>Non ci sono preferiti</h2>}
                <h3>I tuoi preferiti</h3>
                {preferiti && preferiti.map(p=>(
                <Col sm={12} md={4}>
                    <Link key={p.id}  to={`/meteo/${p.name}`}>
                    <Card >
                        <h4>{p.name}</h4>
                    </Card>
                
                    </Link>
                </Col>
                ))}
            </Row>
       </Container>
    </>
}

export default Home