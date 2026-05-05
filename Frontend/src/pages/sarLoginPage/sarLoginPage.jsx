import SarFormLogin from "../../components/organisms/sarFormLogin/sarFormLogin"
import "./sarLoginPage.css"

function SarLoginPage() {
    return (
        <div className="sar-login-page">

            <div className="sar-login-panel-izq">
                <div className="sar-login-branding">
                    <h1 className="sar-login-brand-titulo">NexBank</h1>
                    <p className="sar-login-brand-subtitulo">
                        Plataforma de gestión de microcréditos
                    </p>
                    <div className="sar-login-features">
                        <div className="sar-login-feature">
                            <span>💰</span>
                            <span>Gestión de préstamos</span>
                        </div>
                        <div className="sar-login-feature">
                            <span>📋</span>
                            <span>Control de cuotas</span>
                        </div>
                        <div className="sar-login-feature">
                            <span>📈</span>
                            <span>Reportes financieros</span>
                        </div>
                        <div className="sar-login-feature">
                            <span>👥</span>
                            <span>Gestión de clientes</span>
                        </div>
                    </div>
                </div>
            </div>

            <div className="sar-login-panel-der">
                <SarFormLogin />
            </div>

        </div>
    )
}
export default SarLoginPage
