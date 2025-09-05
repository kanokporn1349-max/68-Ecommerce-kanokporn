import { useState } from "react";

const RadioForm = () => {
    const [dept, setDept] = useState('');
    return (
        <div>
            <h2> what is your department?</h2>
            <imput type='redio' name='rdDept' value='DBT'
            onChange={(e) => setDept(e.targt.value)} /> DBT
            <imput type='redio' name='rdDept' value='IT'
            onChange={(e) => setDept(e.targt.value)} /> IT
            <imput type='redio' name='rdDept' value='Food'
            onChange={(e) => setDept(e.targt.value)} /> Food
            <imput type='redio' name='rdDept' value='Marketing'
            onChange={(e) => setDept(e.targt.value)} /> Marketing
            <hr/>
            <h3> Your department : {dept} </h3>
        </div>
    )
}
export default RadioForm;