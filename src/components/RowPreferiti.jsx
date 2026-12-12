import { Card, Col, Container, Row } from "react-bootstrap"
import { FiGlobe, FiMapPin } from "react-icons/fi"
import { Link } from "react-router"

const FavoritesRow = ({favorites})=>{
    return <>
     <Container>
            <Row className="g-4">
                <Col xs={12}>
                    <h3 className="detail-grid-title mt-4">I tuoi preferiti</h3>
                </Col>
                {favorites.length === 0 && (
                    <Col xs={12}>
                        <Card>
                            <div className="empty-state p-4">
                                <FiGlobe size={20} className="me-2" />
                                Non ci sono preferiti — cerca una città per iniziare!
                            </div>
                        </Card>
                    </Col>
                )}
              {favorites.map(p=>(
                <Col sm={12} md={4} key={p.name}>
                    <Link to={`/meteo/${p.name}`}>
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

export default FavoritesRow