import React, { useContext, useState } from 'react'
import { DContext } from '../MyContext'
import { v4 as uuidv4 } from "uuid"


export default function Todo() {
    const { tasks, setTask } = useContext(DContext)

    const [inputValue, setInputValue] = useState("")
    const [addorsave, setAddorsave] = useState("ADD")
    const [editId, setEditId] = useState(null)
    const [dueDate, setDueDate] = useState(null)
    const [error, setError] = useState("")

    const addTask = () => {
            const newTask = {
                id: uuidv4(),
                task: inputValue,
                createdAt: new Date().toISOString(),
                dueDate: dueDate
            }
            setTask(prev => [...prev, newTask])
            setInputValue("")
            setDueDate(" ")
    }

    const editTask = (id) => {
        const updatedTask = tasks.map(each => each.id === id ? { ...each, task: inputValue } : each)
        setTask(updatedTask)
        setInputValue('')
        setAddorsave("ADD")
        setEditId(null)
    }

    const clickAddorSave = () => {
        if (addorsave === "ADD") {
            if (inputValue === "" && dueDate === null) {
                setError("*Enter Task to Add")
            } else {
                setError("")
                addTask()
            }
        }
        else {
            editTask(editId)
        }
    }

    const clickEdit = (id) => {
        const findTask = tasks.find(item => item.id === id)
        setInputValue(findTask.task)
        setAddorsave("SAVE")
        setEditId(id)
    }


    const deleteTask = (id) => {
        const filterTask = tasks.filter(item => item.id !== id)
        setTask(filterTask)
    }


    return (
        <div className='bg-pink-100 h-[100vh] p-3'>
            <h1 className='text-[40px] italic text-pink-700 font-bold text-center'>Todos</h1>
            <p className='text-[25px] italic font-bold text-pink-700 ml-5'>Create Task</p>

            <div className='mt-6 ml-5'>
                <label htmlFor='task' className='text-[20px] italic font-bold text-purple-950'>Add Task :-</label>
                <input onChange={(event) => setInputValue(event.target.value)} value={inputValue} type='text' placeholder='Enter your task here' id='task' className='h-[30px] ml-3 rounded-md p-2 hover:bg-purple-300 text-gray-600' />
                <label id='calender' className='text-[20px] italic font-bold text-purple-950 ml-3'>Set Due date :-</label>
                <input onChange={(event) => setDueDate(event.target.value)} value={dueDate} type='date' id='calender' name='calender' className='h-[30px] ml-3 rounded-md p-2 hover:bg-purple-300 text-gray-600' />
                <button onClick={() => clickAddorSave()} className='p-2 text-white rounded-md ml-3 w-[100px] bg-purple-950 text-bold italic hover:bg-pink-700'>{addorsave}</button>
            </div>
            <p className='text-red-900 text-[20px] font-bold italic ml-3 mt-2'>{ error}</p>
            <h1 className='text-[25px] italic font-bold text-pink-700 mt-6 ml-5'>My Tasks</h1>
            <ul className='mt-6'>
                {
                    tasks.map(eachItem => (
                        <li className='flex justify-around m-3 bg-purple-200 p-3 w-[70%] ml-28 rounded-[8px]'>

                            <p className='text-[20px] font-bold text-purple-950'>Todo : <spam className="text-gray-600">{eachItem.task}</spam></p>
                            <p className='text-[20px] font-bold text-purple-950'>Created at : <spam className="text-gray-600"> {new Date(eachItem.createdAt).toLocaleDateString()}</spam></p>

                            <p className='text-[20px] font-bold text-purple-950'>Due Date : <spam className="text-gray-600">{eachItem.dueDate}</spam></p>

                            <div>
                                <button onClick={() => clickEdit(eachItem.id)} className='mr-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#300AF2"><path d="M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z" /></svg>
                                </button>
                                <button onClick={() => deleteTask(eachItem.id)} className='ml-3'>
                                    <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#8F1603"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z" /></svg>
                                </button>
                            </div>

                        </li>
                    ))
                }
            </ul>
        </div>
    )
}
