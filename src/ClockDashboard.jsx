import ClockTime from "./ClockTime"
import "./ClockDashboard.css"

function ClockDashboard() {
    const cities = [
        {name: "Sydney", timezone: "Australia/Sydney"},
        {name: "Singapore", timezone: "Asia/Singapore"},
        {name: "New York", timezone: "America/New_York"},
        {name: "London", timezone: "Europe/London"},
        {name: "Moscow", timezone: "Europe/Moscow"}
    ]

    cities.forEach((city) => {
        console.log({city})
    })
    // need to iterate through cities list
    // parse into ClockTime(city)

    return (
        <div>
            <h1 class="text-7xl text-[#1bde7c]">World Time</h1>
            <ul class="flex justify-center text-center flex-wrap">{cities.map((city) =>(
                <ClockTime city = {city}/>
            ))}</ul>
        </div>
    )
}

export default ClockDashboard 