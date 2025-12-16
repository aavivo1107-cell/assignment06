import { useState } from "react"

function Agecomponents(){
    const name = "Thitikan"
    const [age, setAge] = useState(20)

    function add() {
    setAge(age + 1)
  }

  function subtract() {
    setAge(age - 1)
  }
    return(
        <>
        <h1>Say Hello!! = {name}</h1>
      <p>Lorem ipsum dolor sit amet consectetur</p>

      <h3>อายุ = {age}</h3>
      <button onClick={add}>เพิ่ม</button>
      <button onClick={subtract}>ลด</button>
        </>
    )
}

export default Agecomponents