import { NavLink } from "react-router-dom"
import { SAR_ROLES } from "../../../constants/sarConstantes"
import "./sarSidebar.css"

const SAR_MENU = {
    [SAR_ROLES.ADMIN]: [
        { sarRuta: "/admin",               sarLabel: "Dashboard"    },
        { sarRuta: "/admin/personas",      sarLabel: "Personas"     },
        { sarRuta: "/admin/sociedades",    sarLabel: "Sociedades"   },
        { sarRuta: "/admin/prestamos",     sarLabel: "Préstamos"    },
        { sarRuta: "/admin/cuotas",        sarLabel: "Cuotas"       },
        { sarRuta: "/admin/gastos",        sarLabel: "Gastos"       },
        { sarRuta: "/admin/movimientos",   sarLabel: "Movimientos"  },
        { sarRuta: "/admin/reportes",      sarLabel: "Reportes"     },
    ],
    [SAR_ROLES.CLIENTE]: [
        { sarRuta: "/cliente",                 sarLabel: "Inicio"         },
        { sarRuta: "/cliente/mis-prestamos",   sarLabel: "Mis Préstamos"  },
        { sarRuta: "/cliente/mis-cuotas",      sarLabel: "Mis Cuotas"     },
    ],
    [SAR_ROLES.COBRADOR]: [
        { sarRuta: "/cobrador",            sarLabel: "Inicio"      },
        { sarRuta: "/cobrador/clientes",   sarLabel: "Clientes"    },
        { sarRuta: "/cobrador/prestamos",  sarLabel: "Préstamos"   },
        { sarRuta: "/cobrador/cobros",     sarLabel: "Cobros"      },
    ],
}

function SarSidebar({ sarRol }) {
    const sarItems = SAR_MENU[sarRol] || []
    return (
        <aside className="sar-sidebar">
            <div className="sar-sidebar-logo">
                <span className="sar-sidebar-logo-icon">🏛️</span>
                <span>NexBank</span>
            </div>
            <nav className="sar-sidebar-nav">
                {sarItems.map(sarItem => (
                    <NavLink
                        key={sarItem.sarRuta}
                        to={sarItem.sarRuta}
                        end={sarItem.sarRuta.split('/').length === 2}
                        className={({ isActive }) => `sar-sidebar-link ${isActive ? 'sar-sidebar-link--activo' : ''}`}
                    >
                        <span className="sar-sidebar-icono">{sarItem.sarIcono}</span>
                        <span>{sarItem.sarLabel}</span>
                    </NavLink>
                ))}
            </nav>
        </aside>
    )
}
export default SarSidebar
