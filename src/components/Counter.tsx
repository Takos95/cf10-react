import {useState} from "react";
import CounterButton from "@/components/CounterButton.tsx";

const Counter = () => {
    const [count, setCount] = useState(0);

    const increaseCount = () => {
        setCount(count + 1);
    }
    const decreaseCount = () => {
        if (count > 0) {
            setCount(count - 1);
        }
    }
    const resetCount = () => {
        setCount(0);
    }

    return(
        <>
            <h1 className="text-center text-2xl">Count:{count}</h1>
            <div className="text-center space-x-4 pt-8">
                
                <CounterButton 
                    label="Increase" 
                    onClick={increaseCount}
                />

                <CounterButton
                    label="Decrease"
                    onClick={decreaseCount}
                    disabled={count === 0}
                />

                <CounterButton
                    label="Reset"
                    onClick={resetCount}
                    disabled={count === 0}
                    addClass='bg-cf-dark-red'
                />
                
                
                {/*<button className="bg-cf-dark-gray text-white py-2 px-4" onClick={increaseCount}>*/}
                {/*    Increase*/}
                {/*</button>*/}
                
                {/*<button className="bg-cf-dark-gray text-white py-2 px-4" onClick={decreaseCount}>*/}
                {/*    Decrease*/}
                {/*</button>*/}
                
                {/*<button className="bg-cf-dark-red text-white py-2 px-4" onClick={resetCount}>*/}
                {/*    Reset*/}
                {/*</button>*/}
            </div>
        </>
    )
}
export default Counter;