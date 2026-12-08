import { useState } from 'react';

export default function UseStateButton() {
    const [count, setCount] = useState(0);
    function handleClick() {
        setCount(count + 1);
    }
    return <button onClick={handleClick}>useStateBtn {count} Time</button>;
}
