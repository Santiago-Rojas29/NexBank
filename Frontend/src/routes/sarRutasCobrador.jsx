import SarRutaProtegida from "./sarRutaProtegida"
import { SAR_ROLES } from "../constants/sarConstantes"

const sarRol = SAR_ROLES.COBRADOR

const sarRutasCobrador = [
    { path: "/cobrador",           element: <h1>Dashboard Cobrador</h1>  },
    { path: "/cobrador/clientes",  element: <h1>Clientes</h1>            },
    { path: "/cobrador/cobros",    element: <h1>Cobros</h1>              },
].map(sarRuta => ({
    ...sarRuta,
    element: <SarRutaProtegida sarRolRequerido={sarRol} sarComponente={sarRuta.element} />
}))

export default sarRutasCobrador