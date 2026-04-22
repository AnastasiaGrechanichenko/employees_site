import React from 'react'
import { useState } from "react";
import { useEmployees } from "./state";
import "./Editor.css"

export default function Editor() {
    const [newName,setNewName] = useState("")

    const employees = useEmployees((state) => state.employees);
    const addEmployee = useEmployees((state)=>state.addEmployee);
    const removeEmployee =  useEmployees((state) => state.removeEmployee);
    const editEmployee = useEmployees((state) => state.editEmployee);

    const add = () => {
        if (newName.trim())  {
            addEmployee(newName.trim());
            setNewName("")
        }
    };

    const edit = (index,currentName) => {
        const newName = prompt("Введите новое имя ", currentName)
        if (newName && newName.trim()) {
            editEmployee(index,newName.trim());
        }
    };
  return (
    <div>
        <h1>Редактор сотрудников</h1>
        <div>
            <input className='input-field'
            type="text"
            value={newName}
            onChange={(e) => setNewName(e.target.value)}
            placeholder= "введите имя нового сотрудника"
            />
            <button onClick={add} className='input-btn'>Добавить</button>
        </div>
        <ul>
            {employees.map((emp,index) => (
                <li key = {index}>
                    {index+1}. {emp}
                    <button className='input-btn' onClick={() => removeEmployee(index)}>Удалить</button>
                    <button className='input-btn' onClick={()=>edit(index,emp)}>Редактировать</button>
                </li>
            ))}
        </ul>
    </div>
  );
}
