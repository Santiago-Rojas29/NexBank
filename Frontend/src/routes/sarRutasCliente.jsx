


import SarRutaProtegida from "./sarRutaProtegida"
import { SAR_ROLES } from "../constants/sarConstantes"

const sarRol = SAR_ROLES.CLIENTE

const sarRutasCliente = [
    { path: "/cliente",              element: <h1>Dashboard Cliente</h1>  },
    { path: "/cliente/mis-prestamos", element: <h1>Mis Préstamos</h1>     },
    { path: "/cliente/mis-cuotas",   element: <h1>Mis Cuotas</h1>         },
].map(sarRuta => ({
    ...sarRuta,
    element: <SarRutaProtegida sarRolRequerido={sarRol} sarComponente={sarRuta.element} />
}))

export default sarRutasCliente