import { useEffect, useState, useRef } from 'react'
import "./Star.css"

function Star({id, position, destroy}){
    const focusRef = useRef(null);

    //Focus's newest star on render
    useEffect(()=>{
        const starFocus = focusRef.current
        starFocus.focus();
    }, [])
    
    return (
        <div
            ref={focusRef}
            tabIndex="0"
            className="Star-Emoji"
            onClick={()=> destroy(id)}
            style={{
                position: "absolute",
                left: `${position.x}px`,
                top: `${position.y}px`
            }}
        >🌟</div>
    )
}

export default Star