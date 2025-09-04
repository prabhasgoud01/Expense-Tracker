import React, { useContext } from 'react'
import { TransactionStore } from '../store/TransactionStore'

const Balance = () => {
 const {balance}= useContext(TransactionStore)
  return (
    <div>
            
            <div className='flex justify-between'>
            <div className="my-6 mt-10">
              <h1 className="font-normal text-sm">YOUR BALANCE :</h1>
               <p className="text-3xl font-semibold">₹{balance.current}</p>
            </div>
            
            </div>
          </div>
  )
}

export default Balance