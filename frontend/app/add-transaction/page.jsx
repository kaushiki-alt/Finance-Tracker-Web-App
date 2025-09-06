'use client'

import React, { useState } from 'react'
import Navbar from '@/component/Navbar'

const page = () => {
    const [transactions, setTransactions] = useState([])
    // add transaction states
    const [amount, setAmount] = useState('')
    const [type, setType] = useState('')
    const [date, setDate] = useState('')

    const API_BASE_URL = 'http://localhost:5000'

    const add_transaction = async (e) => {
            e.preventDefault();

        const data = {
            amount: amount,
            type: type,
            date: date
        }

        { console.log("data: ", data) }
        const token = localStorage.getItem("access_token");
        try {
            const response = await fetch(`${API_BASE_URL}/transactions`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(data)
            });

            const result = await response.json();
            if (response.ok) {
                console.log("Transaction added successfully");
                // Clear form after successful submission
                setAmount('');
                setType('');
                setDate('');
            } else {
                console.log("Something went wrong !", result);
            }
        } catch (err) {
            console.error('Network Error:', err);
        }
    }

    return (
        <div className="main-container flex gap-[40px] overflow-hidden text-text-primary">
            <Navbar />
            <div className="main flex flex-col mt-12 gap-10 w-full overflow-hidden mr-6 ml-[150px]">
                <div className='container flex flex-col bg-bg-secondary w-full max-w-4xl min-h-[80vh] mx-auto px-10 py-16 gap-8 rounded-2xl shadow-xl border border-border-fields'>
                    <div className="text-center">
                        <h1 className='text-4xl font-bold text-text-primary mb-2'>Add Transaction</h1>
                        <p className='text-lg text-text-secondary/70'>Enter your transaction details below</p>
                    </div>
                    
                    <form onSubmit={add_transaction} className="flex flex-col gap-6 w-full max-w-2xl mx-auto">
                        <div className="form-group">
                            <label htmlFor="amount" className="block text-lg font-medium text-text-primary mb-3">
                                Amount
                            </label>
                            <input 
                                type="number" 
                                value={amount} 
                                name="amount" 
                                id="amount" 
                                placeholder='Enter the amount' 
                                onChange={(e) => setAmount(e.target.value)} 
                                className='w-full px-6 py-4 text-lg text-text-secondary border border-border-fields rounded-xl focus:outline-none hover:shadow-md transition-all duration-200 shadow-sm' 
                                required
                            />
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="type" className="block text-lg font-medium text-text-primary mb-3">
                                Transaction Type
                            </label>
                            <select 
                                value={type} 
                                name="type" 
                                id="type" 
                                onChange={(e) => setType(e.target.value)} 
                                className='w-full px-6 py-4 text-lg text-text-secondary  border border-border-fields rounded-xl focus:outline-none hover:shadow-md transition-all duration-200 shadow-sm'
                                required
                            >
                                <option value="">Select transaction type</option>
                                <option value="income">Income</option>
                                <option value="expense">Expense</option>
                            </select>
                        </div>
                        
                        <div className="form-group">
                            <label htmlFor="date" className="block text-lg font-medium text-text-primary mb-3">
                                Date
                            </label>
                            <input 
                                type="date" 
                                value={date} 
                                name="date" 
                                id="date" 
                                onChange={(e) => setDate(e.target.value)} 
                                className='w-full px-6 py-4 text-lg text-text-secondary  border border-border-fields rounded-xl focus:outline-none hover:shadow-md transition-all duration-200 shadow-sm'
                                required
                            />
                        </div>
                        
                        <button 
                            type="submit" 
                            className='w-full bg-cta-primary hover:bg-cta-primary/90 text-white text-xl font-semibold py-4 px-8 rounded-xl transition-all duration-200 hover:shadow-lg transform hover:-translate-y-0.5 mt-4'
                        >
                            Add Transaction
                        </button>
                    </form>
                </div>
            </div>
        </div>
    )
}

export default page
