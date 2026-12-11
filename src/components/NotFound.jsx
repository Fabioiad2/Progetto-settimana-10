import { Container } from "react-bootstrap"
import { Link } from "react-router"
import { FiCloudOff, FiHome } from "react-icons/fi"

const NotFound = ()=>{
    return <Container className="notfound-wrap">
        <FiCloudOff size={44} className="text-muted-custom mb-2" />
        <h2>404</h2>
        <p className="text-muted-custom mb-0">Oops! La pagina che cerchi non esiste.</p>
        <Link to='/' className="btn btn-home"><FiHome size={15} className="me-2" />Torna alla home</Link>
    </Container>
}

export default NotFound