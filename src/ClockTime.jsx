// Insert logic for getting the time for each timezone. 
// Create a new Date object,
// use setInterval to increment the increment to 1 second (1000 milliseconds), create a new Date object each time.
// use the Date.toLocaleTimeString method to set the format, set Timezone, hour, minute and second.
import {useEffect, useState} from 'react'
import './ClockTime.css'

function ClockTime({city}) {

    const [time, setTime] = useState(new Date())

    useEffect(() => {
        // run setTime(new Date()) every second
        const timer = setInterval(() => {
            setTime(new Date())
        }, 1000)
        
        return () => {
            clearInterval(timer)
        }

    },[])

    const formattedTime = time.toLocaleTimeString("en-GB",{
        timeZone: city.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit"
    })

    return (
        <div className="clock-zone">
            <h2>{city.name}</h2>
            <div>{formattedTime}</div>
        </div>
    )
}

export default ClockTime;