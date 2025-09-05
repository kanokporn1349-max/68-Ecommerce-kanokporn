import { useState } from "react";

// สอนการใช้งาน useState ใน React
const ReactState = () => {
    // สร้าง state ชื่อ const และฟังก์ชัน setConst เพื่ออัพเดตค่า const
    const [name, setName] = useState('Tong');
    const [age, setAge] = useState('19');

    const updeteInfo = () =>{
        setName ('Meiji');
        setAge (19);
    }
    return (
        <div>
            <h1> Name: {name}</h1>
            <h1> Age: {age}</h1>
            <button onClick={updeteInfo}> update Info </button>
        </div>
    )
}
export default ReactState;