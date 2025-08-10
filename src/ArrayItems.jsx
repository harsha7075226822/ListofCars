import React, { useState } from 'react'

function ArrayItems() {

    const [cars,setCars] = useState([])
    const [year,setYear] = useState(new Date().getFullYear())
    const [company,setCompany] = useState("")
    const [name,setName] = useState("")


    const ḤandleYear = (event) => {
        setYear(event.target.value)
    }

    const HandleCarCompany = (event) => {
        setCompany(event.target.value)
    }

    const handleCarName = (event) => {
        setName(event.target.value)
    }

    const HandleCarDetails = () => {
        const newCar = {
            year,
            company,
            name

        }

        setCars([...cars,newCar])
        setName("")
        setCompany("")
        setYear(new Date().getFullYear())
    }

    const RemoveCar = (index) => {
        setCars(cars.filter((element,i)=>i!==index))
    }

  return (
    <div>
      <p>List Of Cars:</p>
      <ul>
        {cars.map((c,index)=><li key={index} onClick={()=>RemoveCar(index)} >{c.year}  {c.company} {c.name}</li>)}
      </ul>

      <input type='number' onChange={ḤandleYear} value={year} /><br/>
      <input type="text" onChange={HandleCarCompany} value={company} placeholder='Enter Car company' /><br/>
      <input type="text" onChange={handleCarName} placeholder='Enter Car name' value={name} /><br/>
      <button onClick={HandleCarDetails} >Add Car</button>
    </div>
  )
}

export default ArrayItems
