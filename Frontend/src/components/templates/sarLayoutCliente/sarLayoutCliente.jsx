import { Outlet } from "react-router-dom"
import SarSidebar from "../../organisms/sarSidebar/sarSidebar"
import SarNavbar  from "../../organisms/sarNavbar/sarNavbar"
import { SAR_ROLES } from "../../../constants/sarConstantes"
import "../sarLayoutAdmin/sarLayoutAdmin.css"

function SarLayoutCliente() {
    return (
        <div className="sar-layout">
            <SarSidebar sarRol={SAR_ROLES.CLIENTE} />
            <div className="sar-layout-contenido">
                <SarNavbar />
                <main className="sar-layout-main"><Outlet /></main>
            </div>
        </div>
    )
}
export default SarLayoutCliente
