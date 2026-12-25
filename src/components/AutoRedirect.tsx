import {useEffect} from "react";

const AutoRedirect = () => {

    useEffect(() => {
        const timer = setTimeout(() => {
            document.location = "https://google.com"
        }, 10000)

        return () => clearTimeout(timer)
    }, [])

    return (
        <>
            <h1 className="text-center text-xl">
                Redirecting in 10 seconds...
            </h1>
        </>
    )

}


export default AutoRedirect;