import { Button } from "react-bootstrap"
import { useNavigate } from "react-router"

const Header = ({ setSearch, search })=>{
    const navigate = useNavigate()

    const searchCityMeteo = () => {
        if (!search || !search.trim()) return  
        navigate(`/meteo/${search.trim()}`)
    }

    
    return <>
    <h1>Meteo app</h1>
        <input  onChange={(e) => setSearch(e.target.value)} type="text" name="" id="" />
        <Button onClick={searchCityMeteo}>Invia</Button>
    </> 
}

export default Header