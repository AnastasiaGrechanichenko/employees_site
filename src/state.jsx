import {create} from "zustand";


export const useEmployees = create((set)=> ({
    employees: ["Иван","Александр","Вячеслав"],

    addEmployee: (name) => set((state) => ({
        employees:[...state.employees,name],
    })),
    removeEmployee:(index)=> set((state)=>({
        employees:state.employees.filter((el,i) => i!==index)
    })),
    editEmployee : (index,newName) => set((state) => ({
        employees: state.employees.map((emp,i)=> i === index ? newName : emp),
    })),
}));