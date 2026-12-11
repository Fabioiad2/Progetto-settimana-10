import { Outlet } from "react-router"
import Header from "./Header"

const Layout = ({setSearch, search})=>{
    return <>
    <Header setSearch={setSearch} search={search}/>
        <Outlet/>
    </>
}

export default Layout