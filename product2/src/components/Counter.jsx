import { use } from "react";
import { useEffect } from "react";
import { useState } from "react";

const Counter = ({ initialCount }) => {
    const [count, setCount ] = useState(initialCount);

    const increase = () => {
        setCount(count + 1);
    }

    useEffect(() => {
        console.log("Birth take place");
    }, []);

    useEffect(() => {
        console.log("Mount Updated", count);
    });

    useEffect(() => {
        return () => {
            console.log("Death take place");
        }
    }, []);

    const decrease = () => {
        setCount(count - 1);
    }
    
    return (
        <div className="counter">
            <button onClick={decrease}>-</button>
            <span>{count}</span>
            <button onClick={increase}>+</button>
        </div>
    )
}

export default Counter;