import { useState } from "react"

function Datacomponents(){
     const [data, setData] = useState([
        { id: 1, name: "ไผ่", gender: "หญิง" },
        { id: 2, name: "แพร", gender: "หญิง" }
      ])
    
      const [show, setShow] = useState(true)
    
      console.table(data)
    
    return(
        <>
        <h1>จำนวนประชากร {data.length}</h1>

      <button onClick={() => setShow(!show)}>{show ? "ซ่อน" : "แสดง"}</button>

      <ul>
        {show && data.map(item => (
          <li key={item.id}>{item.id} | {item.name} | ({item.gender})</li>
        ))}
      </ul>
        </>
    )
}

export default Datacomponents