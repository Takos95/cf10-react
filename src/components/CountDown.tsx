import {useEffect, useState} from "react";

const CountDown = () => {
    const [seconds, setSeconds] = useState(100)
    const [running, setRunning] = useState(false)

    useEffect(() => {
        if (!running || seconds <= 0) return;

        const interval = setInterval(() =>{
            setSeconds((prev) => {
                if (prev <= 1) {
                    clearInterval(interval);
                    return 0;
                }
                return prev -1
            } )
        }, 1000); //1000ms = 1s
        return () => {
            clearInterval(interval);
        }
    }, [running]);

    const handlerStart = () => setRunning(true)
    const handlerStop = () => setRunning(false)
    const handlerReset = () => {
        setSeconds(100);
        setRunning(false);
    }

    return(
        <>
            <div className="text-center">
                <h2 className="text-2xl mb-8">
                    Countdown: {seconds} seconds
                </h2>
                <div className="space-x-2">
                    <button className="px4 py-2 bg-green-500 text-white disabled:opacity-70 rounded"
                    onClick={handlerStart}
                    disabled={running || seconds === 0}>
                        Start
                    </button>

                    <button className="px4 py-2 bg-red-500 text-white disabled:opacity-70 rounded"
                    onClick={handlerStop}
                    disabled={!running}>
                        Stop
                    </button>

                    <button className="px4 py-2 bg-gray-500 text-white rounded"
                    onClick={handlerReset}>
                        Reset
                    </button>
                </div>
            </div>
        </>
    )
}
export default CountDown;