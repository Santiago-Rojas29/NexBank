import { Navigate, Outlet } from "react-router-dom"

function SarRutaProtegida({ sarRolRequerido }) {
    const sarToken = localStorage.getItem("sarToken")
    const sarRol   = localStorage.getItem("sarRol")

    if (!sarToken)                  return <Navigate to="/" replace />
    if (sarRol !== sarRolRequerido) return <Navigate to="/" replace />

    return <Outlet />
}
export default SarRutaProtegida
