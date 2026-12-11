import { Container } from "react-bootstrap"
import { Link } from "react-router"

const NotFound = ()=>{
    return <Container>
        <h2>Errore404</h2>
        <Link to='/'>Torna alla home</Link>
    </Container>
}

export default NotFound