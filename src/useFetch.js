import { useEffect, useState } from "react"

export const useFetch = (url) => {
    const [data, setData] = useState(null)
    const [error, SetError] = useState(null)

    useEffect(() => {
        const fetchData = async () => {
            const token = localStorage.getItem('adminToken')

            const headers = {
                "Content-Type" : "application/json"
            }
                    if(token){
            headers.Authorization = `Bearer ${token}`
            }
            
            const response = await fetch(url, {
                headers: headers,
            })
            if(!response.ok){
                throw new Error('Failed to fetch data.')
            }

            const result = await response.json()
            setData(result)
        }

        fetchData().catch(err => SetError(err.message))
    }, [url])
    
    return {data, error}
}