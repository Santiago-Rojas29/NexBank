import "./sarLabel.css"

function SarLabel({sarTexto,sarHtmlFor}){
    return(
        <label htmlFor={sarHtmlFor} className="sar-label">

            {sarTexto}
            
        </label>
    )
}

export default SarLabel


