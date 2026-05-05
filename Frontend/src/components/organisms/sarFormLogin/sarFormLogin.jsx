import { useState } from "react"
import { useNavigate } from "react-router-dom"
import SarMensajeAlerta from "../../molecules/sarMensajeAlerta/sarMensajeAlerta"
import SarSpinner from "../../atoms/sarSpinner/sarSpinner"
import { sarIniciarSesion } from "../../../services/sarAuthService"
import "./sarFormLogin.css"

function SarFormLogin() {
    const [sarIdentificacion, setSarIdentificacion] = useState("")
    const [sarPassword,       setSarPassword]       = useState("")
    const [sarError,          setSarError]           = useState("")
    const [sarCargando,       setSarCargando]        = useState(false)
    const sarNavegar = useNavigate()

    const sarManejarLogin = async () => {
        if (!sarIdentificacion || !sarPassword) {
            setSarError("Completa todos los campos")
            return
        }
        try {
            setSarCargando(true)
            setSarError("")
            const sarData = await sarIniciarSesion(sarIdentificacion, sarPassword)

            localStorage.setItem("sarToken",     sarData.sarToken)
            localStorage.setItem("sarRol",       sarData.sarUsuario.rol)
            localStorage.setItem("sarNombre",    sarData.sarUsuario.nombres)
            localStorage.setItem("sarIdPersona", sarData.sarUsuario.id_persona)

            const sarRol = sarData.sarUsuario.rol
            if (sarRol === "admin")    sarNavegar("/admin",    { replace: true })
            else if (sarRol === "cliente")  sarNavegar("/cliente",  { replace: true })
            else if (sarRol === "cobrador") sarNavegar("/cobrador", { replace: true })
            else setSarError("Rol no reconocido: " + sarRol)
        } catch {
            setSarError("Identificación o contraseña incorrecta")
        } finally {
            setSarCargando(false)
        }
    }

    const sarManejarEnter = (e) => {
        if (e.key === "Enter") sarManejarLogin()
    }

    return (
        <div className="sar-login-form">
            <div className="sar-login-logo">
                <span className="sar-login-logo-icono">🏛️</span>
            </div>
            <h2 className="sar-login-titulo">Bienvenido</h2>
            <p className="sar-login-subtitulo">Ingresa tus credenciales para continuar</p>

            <div className="sar-login-campo">
                <label className="sar-login-label">Identificación</label>
                <input
                    className="sar-login-input"
                    type="text"
                    placeholder="Número de identificación"
                    value={sarIdentificacion}
                    onChange={e => setSarIdentificacion(e.target.value)}
                    onKeyDown={sarManejarEnter}
                />
            </div>

            <div className="sar-login-campo">
                <label className="sar-login-label">Contraseña</label>
                <input
                    className="sar-login-input"
                    type="password"
                    placeholder="Contraseña"
                    value={sarPassword}
                    onChange={e => setSarPassword(e.target.value)}
                    onKeyDown={sarManejarEnter}
                />
            </div>

            <SarMensajeAlerta sarMensaje={sarError} sarTipo="error" />

            {sarCargando
                ? <div className="sar-login-spinner"><SarSpinner /></div>
                : <button className="sar-login-btn" onClick={sarManejarLogin}>
                    Iniciar sesión →
                  </button>
            }
        </div>
    )
}
export default SarFormLogin
