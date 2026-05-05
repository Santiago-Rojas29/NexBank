import { BrowserRouter, Routes, Route } from "react-router-dom"
import "./App.css"

import SarRutaProtegida   from "./routes/sarRutaProtegida"
import SarLoginPage       from "./pages/sarLoginPage/sarLoginPage"
import SarLayoutAdmin     from "./components/templates/sarLayoutAdmin/sarLayoutAdmin"
import SarLayoutCliente   from "./components/templates/sarLayoutCliente/sarLayoutCliente"
import SarLayoutCobrador  from "./components/templates/sarLayoutCobrador/sarLayoutCobrador"

import SarDashboardAdmin  from "./pages/admin/sarDashboardAdmin/sarDashboardAdmin"
import SarPersonasPage    from "./pages/admin/sarPersonasPage/sarPersonasPage"
import SarPrestamosPage   from "./pages/admin/sarPrestamosPage/sarPrestamosPage"
import SarCuotasPage      from "./pages/admin/sarCuotasPage/sarCuotasPage"
import SarGastosPage      from "./pages/admin/sarGastosPage/sarGastosPage"
import SarMovimientosPage from "./pages/admin/sarMovimientosPage/sarMovimientosPage"
import SarSociedadesPage  from "./pages/admin/sarSociedadesPage/sarSociedadesPage"
import SarReportesPage    from "./pages/admin/sarReportesPage/sarReportesPage"

import SarDashboardCliente  from "./pages/cliente/sarDashboardCliente/sarDashboardCliente"
import SarMisPrestamosPage  from "./pages/cliente/sarMisPrestamosPage/sarMisPrestamosPage"
import SarMisCuotasPage     from "./pages/cliente/sarMisCuotasPage/sarMisCuotasPage"

import SarDashboardCobrador        from "./pages/cobrador/sarDashboardCobrador/sarDashboardCobrador"
import SarClientesPage             from "./pages/cobrador/sarClientesPage/sarClientesPage"
import SarPrestamosCobradorPage    from "./pages/cobrador/sarPrestamosCobradorPage/sarPrestamosCobradorPage"
import SarCobrosPage               from "./pages/cobrador/sarCobrosPage/sarCobrosPage"

function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<SarLoginPage />} />

                <Route element={<SarRutaProtegida sarRolRequerido="admin" />}>
                    <Route element={<SarLayoutAdmin />}>
                        <Route path="/admin"              element={<SarDashboardAdmin />}  />
                        <Route path="/admin/personas"     element={<SarPersonasPage />}    />
                        <Route path="/admin/prestamos"    element={<SarPrestamosPage />}   />
                        <Route path="/admin/cuotas"       element={<SarCuotasPage />}      />
                        <Route path="/admin/gastos"       element={<SarGastosPage />}      />
                        <Route path="/admin/movimientos"  element={<SarMovimientosPage />} />
                        <Route path="/admin/sociedades"   element={<SarSociedadesPage />}  />
                        <Route path="/admin/reportes"     element={<SarReportesPage />}    />
                    </Route>
                </Route>

                <Route element={<SarRutaProtegida sarRolRequerido="cliente" />}>
                    <Route element={<SarLayoutCliente />}>
                        <Route path="/cliente"                element={<SarDashboardCliente />}  />
                        <Route path="/cliente/mis-prestamos"  element={<SarMisPrestamosPage />}  />
                        <Route path="/cliente/mis-cuotas"     element={<SarMisCuotasPage />}     />
                    </Route>
                </Route>

                <Route element={<SarRutaProtegida sarRolRequerido="cobrador" />}>
                    <Route element={<SarLayoutCobrador />}>
                        <Route path="/cobrador"             element={<SarDashboardCobrador />}      />
                        <Route path="/cobrador/clientes"    element={<SarClientesPage />}           />
                        <Route path="/cobrador/prestamos"   element={<SarPrestamosCobradorPage />}  />
                        <Route path="/cobrador/cobros"      element={<SarCobrosPage />}             />
                    </Route>
                </Route>
            </Routes>
        </BrowserRouter>
    )
}
export default App
