import { Button, Container, Dropdown, Form, InputGroup, Navbar } from "react-bootstrap"
import { Link, useNavigate } from "react-router"
import { FiSun, FiSearch, FiStar, FiMapPin } from "react-icons/fi"

const Header = ({ setSearch, search, favorites }) => {
    const navigate = useNavigate()

    const searchCityWeather = () => {
        if (!search || !search.trim()) return
        navigate(`/meteo/${search.trim()}`)
    }

    const handleKeyDown = (e) => {
        if (e.key === 'Enter') searchCityWeather()
    }

    // Ultimi 3 preferiti, dal più recente
    const recentFavorites = (favorites ?? []).slice(-3).reverse()

    return (
        <Navbar expand="lg" className="app-header">
            <Container>
                
                <Navbar.Brand  className="brand d-flex align-items-center gap-2">
                    <Link to='/'>
                    <FiSun size={26} className="brand-icon" />
                    EpiWeather
                    </Link>
                </Navbar.Brand>

                <div className="nav-right">
                    <InputGroup className="search-bar">
                        <Form.Control
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            onKeyDown={handleKeyDown}
                            placeholder="Cerca una città..."
                        />
                        <Button className="btn-search" onClick={searchCityWeather}>
                            <FiSearch size={15} /> Cerca
                        </Button>
                    </InputGroup>

                    {recentFavorites.length > 0 && (
                        <Dropdown align="end" className="fav-dropdown">
                            <Dropdown.Toggle className="fav-dropdown-toggle" aria-label="Preferiti">
                                <FiStar size={15} />
                                <span className="fav-dropdown-label">Preferiti</span>
                                <span className="fav-badge">{(favorites ?? []).length}</span>
                            </Dropdown.Toggle>

                            <Dropdown.Menu className="fav-menu">
                                {recentFavorites.map(p => (
                                    <Dropdown.Item as={Link} to={`/meteo/${p.name}`} key={p.name}>
                                        <FiMapPin size={14} className="me-2 fav-menu-pin" />
                                        {p.name}
                                    </Dropdown.Item>
                                ))}
                            </Dropdown.Menu>
                        </Dropdown>
                    )}
                </div>
            </Container>
        </Navbar>
    )
}

export default Header