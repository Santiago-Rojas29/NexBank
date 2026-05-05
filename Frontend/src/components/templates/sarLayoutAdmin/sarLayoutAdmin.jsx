import { Outlet } from "react-router-dom"
import SarSidebar from "../../organisms/sarSidebar/sarSidebar"
import SarNavbar  from "../../organisms/sarNavbar/sarNavbar"
import { SAR_ROLES } from "../../../constants/sarConstantes"
import "./sarLayoutAdmin.css"

function SarLayoutAdmin() {
    return (
        <div className="sar-layout">
            <SarSidebar sarRol={SAR_ROLES.ADMIN} />
            <div className="sar-layout-contenido">
                <SarNavbar />
                <main className="sar-layout-main">
                    <Outlet />
                </main>
            </div>
        </div>
    )
}
export default SarLayoutAdmin
