import { useNavigate } from "react-router-dom"
import SarBadge from "../../atoms/sarBadge/sarBadge"
import "./sarNavbar.css"

function SarNavbar() {
    const sarNavegar = useNavigate()
    const sarNombre  = localStorage.getItem("sarNombre") || ""
    const sarRol     = localStorage.getItem("sarRol")    || ""

    const sarHandleLogout = () => {
        localStorage.clear()
        sarNavegar("/", { replace: true })
    }

    return (
        <header className="sar-navbar">
            <div className="sar-navbar-titulo">NexBank</div>
            <div className="sar-navbar-usuario">
                <span className="sar-navbar-nombre">{sarNombre}</span>
                <SarBadge sarTexto={sarRol} />
                <button className="sar-navbar-logout" onClick={sarHandleLogout}>Cerrar sesión</button>
            </div>
        </header>
    )
}
export default SarNavbar
