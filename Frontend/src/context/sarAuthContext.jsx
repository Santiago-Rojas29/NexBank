import { createContext,useState } from "react";


export const SarAuthContext=createContext();

export function SarAuthProvider({children}){
    const [sarUsuario,setUsuario]=useState(()=>{
        const sarNombre= localStorage.getItem("sarNombre")
        const sarRol=localStorage.getItem("sarRol")
        const sarToken=localStorage.getItem("sarToken")


        if(sarToken && sarRol) return {sarNombre,sarRol,sarToken}
        return null
    })


    const sarGuardarSesion=(sarDatos)=>{
        localStorage.setItem("sarToken", sarDatos.sarToken)
        localStorage.setItem("sarRol", sarDatos.sarUsuario.sarRol)
        localStorage.setItem("sarNombre", sarDatos.sarUsuario.sarNombre)


        setUsuario({
            sarToken: sarDatos.sarToken,
            sarNombre: sarDatos.sarUsuario.sarNombre,
            sarRol: sarDatos.sarUsuario.sarRol,
        })


    }

    const sarCerrarSesion=()=>{
        localStorage.clear()
        setUsuario(null)
    }
    

    return(
        <SarAuthContext.Provider value={{sarUsuario,sarCerrarSesion,sarGuardarSesion}}>
            {children}

        </SarAuthContext.Provider>
    )
}