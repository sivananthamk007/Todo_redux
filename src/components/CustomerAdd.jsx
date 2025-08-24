import React, { useState } from 'react'
import { add_Customer } from '../slices/CustomerSlice'
import { useDispatch } from 'react-redux'
export default function CustomerAdd() {
    const [name, setname] = useState([])
    const dispatch = useDispatch()

    function Add_Customer() {
        dispatch(add_Customer(name))
        setname("")

    }
    return (
        <div>
            <h1 className='text-center font-semibold text-xl pt-5'>Customer Add</h1>
            <div className='mt-10 ms-16'>
                <input type="text" placeholder='name' value={name} onChange={(e) => setname(e.target.value)}
                    className='bg-neutral-300 border rounded py-1 px-2 mr-3' />
                <button onClick={() => Add_Customer()} className='bg-blue-700 px-3 py-1 rounded text-white'>Add</button>
            </div>


        </div>
    )
}
