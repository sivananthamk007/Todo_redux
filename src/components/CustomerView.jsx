import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { delete_customer } from '../slices/CustomerSlice';

export default function CustomerView() {
    const selector = useSelector((state) => state.customer);
    const dispatch = useDispatch();

    function delete_Item(index) {
        dispatch(delete_customer(index))
    }

    return (
        <div>
            <h1 className='mt-10 text-xl font-semibold'>Customer View</h1>
            <ul className='ms-7 mt-7'>
                {
                    selector.map((customer, index) =>

                        <li className='mt-3'>{customer}
                            <button onClick={() => delete_Item(index)} className='bg-red-600 px-2  text-white rounded ms-2'>delete</button></li>
                    )
                }

            </ul>
        </div>
    )
}
