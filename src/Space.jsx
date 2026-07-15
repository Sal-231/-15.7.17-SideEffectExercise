import { useEffect, useState, useRef } from 'react'
import Star from "./Star"

function Space(){
    const [stars, setStars] = useState([]);
    const timeRef = useRef(null);

    const starSize = 25;

    function random(min=0, max=0){
        return Math.random() * (max - min) + min;
    }

    //Keeps stars without matching ID (Removes given ID)
    function destroy(id){
        setStars(prevStars =>
            prevStars.filter(stars => stars.id !== id));
    }

    //Every 2.5 seconds, adds newStar (with data) to stars array
    useEffect(()=>{
        timeRef.current = setInterval(()=>{
            const newStar = {
                id: Date.now() + Math.random(),
                position: {
                    x: random(0, window.innerWidth - starSize),
                    y: random(0, window.innerHeight - starSize)
                }
            }
            
            setStars(prevStars => [...prevStars, newStar]);
        }, 2500)
    },[])

    //Prevents memory leaks (unmounting)
    useEffect(()=>{
        return()=>{
            if (timeRef.current) clearInterval(timeRef.current);
        }
    },[])

    return (
        <>
            {
                stars.map((s)=>{
                    return(
                        <Star
                            key={s.id}
                            id={s.id}
                            position={{x: s.position.x, y: s.position.y}}
                            destroy={destroy}
                        />
                    )
                })
            }
        </>
    )
}

export default Space
//