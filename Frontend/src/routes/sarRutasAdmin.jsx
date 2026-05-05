import SarRutaProtegida from "./sarRutaProtegida"
import { SAR_ROLES } from "../constants/sarConstantes"

const sarRol = SAR_ROLES.ADMIN

const sarRutasAdmin = [
    { path: "/admin",         element: <h1>Dashboard Admin</h1>    },
    { path: "/admin/personas", element: <h1>Personas</h1>          },
    { path: "/admin/prestamos", element: <h1>Préstamos</h1>        },
    { path: "/admin/cuotas",   element: <h1>Cuotas</h1>            },
    { path: "/admin/gastos",   element: <h1>Gastos</h1>            },
    { path: "/admin/movimientos", element: <h1>Movimientos</h1>    },
    { path: "/admin/sociedades", element: <h1>Sociedades</h1>      },
].map(sarRuta => ({
    ...sarRuta,
    element: <SarRutaProtegida sarRolRequerido={sarRol} sarComponente={sarRuta.element} />
}))

export default sarRutasAdmin