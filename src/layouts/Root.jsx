import { Outlet } from "react-router-dom"
import Header from "../components/Header/Header"
import Footer from "../components/Footer/Footer"

const Root = () => {
    return (
        <div className="flex min-h-screen flex-col">
            <Header />

            <main className="flex-1 bg-[#f5eedf]">
                <Outlet />
            </main>

            <Footer />
        </div>
    )
}

export default Root