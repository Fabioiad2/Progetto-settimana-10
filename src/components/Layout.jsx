import { Outlet } from "react-router"
import Header from "./Header"

const Layout = ({setSearch, search, preferiti})=>{
    return <>
    <Header preferiti={preferiti} setSearch={setSearch} search={search}/>
        <Outlet/>
    </>
}

export default Layout