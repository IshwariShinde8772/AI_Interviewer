import React, { useEffect, useState } from "react"
import axios from "axios"
import { useParams } from "react-router-dom"
import { ServerUrl } from "../App"
import Step3Report from "../components/Step3Report"

function InterviewReport(){
    const {id}=useParams()
    const [report,setReport]=useState(null)
    const [error,setError]=useState("")


    useEffect(()=>{
        const fetchReport=async()=>{
            try {
                const result=await axios.get(
                    `${ServerUrl}/api/interview/report/${id}`,
                    {withCredentials:true}
                )
                console.log(result.data)
                setReport(result.data)
            } catch (requestError) {
                console.error("Failed to load interview report:", requestError)
                setError(requestError.response?.data?.message || "Failed to load interview report.")
            } 
        }

        fetchReport()
    },[id])
    
    if(!report){

        return(
            <div className='min-h-screen flex items-center justify-center'>
                <p role={error ? "alert" : undefined} className={error ? "text-red-600 text-lg" : "text-gray-500 text-lg"}>
                    {error || "Loading Report...."}
                </p>

            </div>
        );

    }

    return <Step3Report report={report}/>
   
}

export default InterviewReport