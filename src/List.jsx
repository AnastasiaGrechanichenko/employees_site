import React from 'react'
import { useEmployees } from './state'

export default function List() {
    const employees = useEmployees((state)=>state.employees);
  return (
    <div>
        <h1>Список сотрудников</h1>
        <ul>
            {employees.map((emp,index) => (
                <li key = {index}>
                    {index + 1}.{emp}
                </li>
            ))}
        </ul> 
    </div>
  );
}
