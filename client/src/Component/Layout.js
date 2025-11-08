import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import { Outlet } from "react-router-dom"
import Nav from "./Nav"
const Layout = () => {
    return (
    <>
    <div><Nav></Nav></div>
    <main>
    <Outlet></Outlet>
    </main>
    </>
)
}
export default Layout
