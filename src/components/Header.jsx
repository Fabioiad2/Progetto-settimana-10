import { Button, Container, Form, InputGroup, Navbar } from "react-bootstrap"
import { Link, useNavigate } from "react-router"
import { FiSun, FiSearch } from "react-icons/fi"

const Header = ({ setSearch, search }) => {
    const navigate = useNavigate()

    const searchCityMeteo = () => {
        if (!search || !search.trim()) return
        navigate(`/meteo/${search.trim()}`)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') searchCityMeteo()
    }

    return (
        <Navbar expand="lg" className="app-header">
            <Container>
                
                <Navbar.Brand  className="brand d-flex align-items-center gap-2">
                    <Link to='/'>
                    <FiSun size={26} className="brand-icon" />
                    EpiWeather
                    </Link>
                </Navbar.Brand>

                <InputGroup className="search-bar">
                    <Form.Control
                        type="text"
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyDown={handleKeyDown}
                        placeholder="Cerca una città..."
                    />
                    <Button className="btn-search" onClick={searchCityMeteo}>
                        <FiSearch size={15} /> Cerca
                    </Button>
                </InputGroup>
            </Container>
        </Navbar>
    )
}

export default Header