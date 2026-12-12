import { Outlet } from "react-router"
import Header from "./Header"

const Layout = ({setSearch, search, favorites})=>{
    return <>
    <Header favorites={favorites} setSearch={setSearch} search={search}/>
        <Outlet/>
    </>
}

export default Layout