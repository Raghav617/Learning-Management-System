import { dummyCourses } from "../assets/assets";
import { createContext ,useState ,useEffect} from "react";

export const AppContext=createContext()

export const AppContextProvider=(props)=>{

    const currency=import.meta.env.VITE_CURRENCY
    
    const[allCourses,setallCourses] =useState([])

    const fetchAllCourses =async()=>{
        setallCourses(dummyCourses)
    }

    useEffect(()=>{
        fetchAllCourses()
    },[])
    const value= {
        currency,allCourses
    }

    return(
        <AppContext.Provider value={value}>
            {props.children}
        </AppContext.Provider>
    )
}