'use client'
import React, { useState } from 'react'

const page = () => {
    const [isSelected, setIsSelected] = useState(false)
    const [amount, setAmount] = useState()
    const [type, setType] = useState()
    const [date, setDate] = useState()
    return (
        <div>
            <>
                {/* Overlay */}
                <div
                    className="fixed inset-0 bg-transparent bg-opacity-30"
                    onClick={() => setIsSelected(false)}
                ></div>

                {/* Modal */}
                <div className="fixed inset-0 flex items-center justify-center">
                    <div
                        className="bg-bg-navbar rounded-xl shadow-xl p-6 px-10 max-w-[90vw] max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()} // prevent closing when clicking inside
                    >
                        <div className="flex justify-between items-center mb-5">
                            <h2 className="text-2xl font-semibold text-text-primary">Edit Transaction</h2>
                            <button
                                onClick={() => setIsSelected(false)}
                                className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                            >
                                ×
                            </button>
                        </div>
                        <div className='form'>
                            <form action="submit" className='flex gap-8 items-center'>
                                <div className="form-group">
                                    <label htmlFor="amount" className="block text-lg font-medium text-text-secondary mb-1">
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
                                    <label htmlFor="type" className="block text-lg font-medium text-text-secondary mb-1">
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
                                    <label htmlFor="date" className="block text-lg font-medium text-text-secondary mb-1">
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

                            </form>

                        </div>

                        <div className="ctas mt-5">
                            <button
                                className="px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                            > Delete
                            </button>

                            <button
                                className="px-4 py-2 bg-cta text-white rounded-lg hover:bg-red-600 transition-colors"
                            > Edit
                            </button>

                        </div>
                    </div>
                </div>
            </>

        </div>
    )
}

export default page
