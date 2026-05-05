import SarLabel from "../../atoms/sarLabel/sarLabel"
import SarInput from "../../atoms/sarInput/sarInput"
import "./sarCampoFormulario.css"

function SarCampoFormulario({ sarId, sarLabel, sarType, sarPlaceholder, sarValor, sarOnChange }) {
    return (
        <div className="sar-campo">
            <SarLabel sarTexto={sarLabel} sarHtmlFor={sarId} />
            <SarInput
                sarId={sarId}
                sarType={sarType}
                sarPlaceholder={sarPlaceholder}
                sarValor={sarValor}
                sarOnChange={sarOnChange}
            />
        </div>
    )
}
export default SarCampoFormulario