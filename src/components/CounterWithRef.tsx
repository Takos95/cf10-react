import CounterButton from "@/components/CounterButton.tsx";
import {useRef, useState} from "react";

const CounterWithRef = () => {

    let localCount = 0;
    const handleLocalClick = () => {
        localCount += 1;
        console.log ("Local: ", localCount)
    }

    const countRef = useRef(0)
    const handleRefClick = () => {
        countRef.current += 1;
            }


    const [count, setCount] = useState(0)
    const handleStatusClick = () => {
        setCount((prev)=> prev +1) ;
    }


    return (
        <>
            <h2 className="text-center text-2xl">State: {count}</h2>
            <h2 className="text-center text-2xl">Ref: {countRef.current}</h2>
            <div className="text-center space-x-4 pt-8">
                <CounterButton label={"Local + 1"} onClick={handleLocalClick}/>
                <CounterButton label={"Ref + 1"} onClick={handleRefClick}/>
                <CounterButton label={"State + 1"} onClick={handleStatusClick}/>

            </div>
        </>
    )
}

export default CounterWithRef