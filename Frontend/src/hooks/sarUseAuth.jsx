import { useContext } from "react"
import { SarAuthContext } from "../context/sarAuthContext"

function sarUseAuth() {
    return useContext(SarAuthContext)
}

export default sarUseAuth