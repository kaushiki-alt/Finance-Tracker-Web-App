'use client'

import React, { useEffect, useMemo, useState } from 'react'
import Navbar from '@/component/Navbar'

const page = () => {
  const [transactions, setTransactions] = useState([])
  const [search, setSearch] = useState('')
  const [isSelected, setIsSelected] = useState(false)
  const [selectedTransaction, setSelectedTransaction] = useState([])
  const [amount, setAmount] = useState('')
  const [type, setType] = useState('')
  const [date, setDate] = useState('')
  const [id, setId] = useState('')

      const API_BASE_URL = 'http://localhost:5000'




  const fetch_transactions = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/transactions`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log("data", data)
        setTransactions(data || []);
      } else {
        console.error("Failed to fetch transactions:", response.status, response.statusText);
      }
    } catch (err) {
      console.error('Network Error:', err);
    }
  }

  const searchedTransactions = useMemo(() => {
    const query = (search || '').toLowerCase().trim();
    if (!query) return transactions;

    return transactions.filter(t => {
      const dateStr = t.date ? new Date(t.date).toLocaleDateString().toLowerCase() : '';
      const rawDateStr = (t.date || '').toLowerCase();
      const typeStr = (t.type || '').toLowerCase();
      return (
        dateStr.includes(query) ||
        rawDateStr.includes(query) ||
        typeStr.includes(query)
      );
    });
  }, [search, transactions]);

  const editOrDelete = (e, idToEditOrDelete) => {
    e.preventDefault();
    setIsSelected(true);

    const selected = transactions.find(t => t.id == idToEditOrDelete)

    setSelectedTransaction(selected);
    setAmount(selected?.amount || '');
    setDate(selected?.date || '');
    setType(selected?.type || '');
    setId(selected?.id || '')
  }
  useEffect(() => {
    fetch_transactions();
  }, [])

    const handleDelete = async (e, idToDelete) => {
    e.preventDefault()
    const token = localStorage.getItem("access_token");
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${idToDelete}`, {
        method: 'DELETE',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },

      });
      if (response.ok) {
        fetch_transactions()
        console.log("Transaction Delted successfully");
        setIsSelected(false);
      } else {
        console.log("Sonmething went wrong!");
      }
    } catch (err) {
      console.error('Network Error:', err);
    }
  }

    const handleEdit = async (e, idToEdit) => {
    const updated_data = {
      amount: amount,
      type: type,
      date: date
    }
    const token = localStorage.getItem("access_token");
    console.log(updated_data);
    try {
      const response = await fetch(`${API_BASE_URL}/transactions/${idToEdit}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify(updated_data)
      });

      if (response.ok) {
        const result = await response.json();
        fetch_transactions()
        setAmount('');
        setDate('');
        setType('');
        console.log("Transaction updated successfully", result);
        setIsSelected(false);
      } else {
        console.log("Sonething went wrong!", result);
      }
    } catch (err) {
      console.error('Network Error:', err);
    }
  }




  return (
    <div className="main-container flex gap-[40px] overflow-hidden">
      <Navbar />
      <div className="main flex flex-col mt-10 gap-8 w-full overflow-hidden mr-4 ml-[150px]">
        <div className="section-1 searchbar">
          <div className="mb-2">
            <h1 className='text-4xl font-bold text-text-primary mb-2'>Transactions</h1>
            <p className='text-lg text-text-secondary/70'>Search and manage your financial records</p>
          </div>
          <form className="relative max-w-[45%] mt-6">
            <div className="relative">
              <input
                type="text"
                name="search"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder='Search by date or type...'
                className='w-full bg-bg-secondary text-text-secondary text-lg px-6 py-3 rounded-xl border border-border-fields focus:outline-none focus:ring-2 focus:ring-cta-primary/20 focus:border-cta-primary transition-all duration-200 hover:shadow-md shadow-sm'
              />
              <div className="absolute inset-y-0 right-0 flex items-center pr-4">
                <svg className="w-5 h-5 text-text-secondary/50" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
          </form>
        </div>

        <div className={`transactions-container bg-bg-secondary w-full min-h-[80vh] rounded-lg shadow-xl border border-border-fields overflow-hidden`}>
          {/* Header */}
          <div className={`${isSelected ? "opacity-30" : "opacity-100"} transition-opacity duration-300 bg-gradient-to-r from-cta-primary/5 to-cta-primary/10 px-8 py-6 border-b border-border-fields`}>
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold text-text-primary">Transaction History</h3>
                <p className="text-text-secondary/70 mt-1">
                  {searchedTransactions.length} transaction{searchedTransactions.length !== 1 ? 's' : ''} found
                </p>
              </div>
              <div className="flex items-center gap-3">
                <div className="bg-status-success/10 text-status-success px-4 py-2 rounded-full text-sm font-medium">
                  Total: ₹{searchedTransactions.reduce((sum, t) => {
                    const amount = Number(t.amount) || 0;
                    return t.type?.toLowerCase() === 'income' ? sum + amount : sum - amount;
                  }, 0).toLocaleString('en-IN')}
                </div>
              </div>
            </div>
          </div>

          {/* Transaction List */}
          <div className={`${isSelected ? "opacity-30" : "opacity-100"} transition-opacity duration-300 p-6`}>
            {searchedTransactions.length === 0 ? (
              <div className="text-center py-16">
                <div className="w-24 h-24 mx-auto mb-4 bg-text-secondary/10 rounded-full flex items-center justify-center">
                  <svg className="w-12 h-12 text-text-secondary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h4 className="text-xl font-semibold text-text-primary mb-2">No transactions found</h4>
                <p className="text-text-secondary/70">Try adjusting your search or add a new transaction</p>
              </div>
            ) : (
              <div className="space-y-3">
                {/* Column Headers */}
                <div className="grid grid-cols-[1fr_1fr_auto] gap-6 px-6 py-4 bg-text-secondary/5 rounded-xl text-sm font-semibold text-text-secondary/70 uppercase tracking-wide">
                  <div>Date</div>
                  <div>Type</div>
                  <div className="text-right">Amount</div>
                </div>

                {/* Transaction Items */}
                {searchedTransactions.map((t, index) => {
                  const isIncome = (t.type || '').toLowerCase() === 'income';
                  const amountColor = isIncome ? 'text-status-success' : 'text-status-fail';
                  const badgeColor = isIncome ? 'bg-status-success/15 text-status-success border-status-success/20' : 'bg-status-fail/15 text-status-fail border-status-fail/20';
                  const formattedAmount = `₹${Number(t.amount).toLocaleString('en-IN')}`;
                  const formattedDate = t.date ? new Date(t.date).toLocaleDateString('en-US', {
                    year: 'numeric',
                    month: 'short',
                    day: 'numeric'
                  }) : '';

                  return (
                    <div onClick={(e) => editOrDelete(e, t.id)}
                      key={t.id || index}
                      className="group grid grid-cols-[1fr_1fr_auto] items-center gap-6 px-6 py-4 rounded-xl bg-bg-primary/30 transition-all duration-200 hover:shadow-md border border-transparent hover:border-border-fields/50"
                    >
                      <div className="flex items-center gap-3">
                        <div>
                          <div className="font-medium text-text-primary">{formattedDate || t.date}</div>
                        </div>
                      </div>

                      <div>
                        <span className={`inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium border ${badgeColor}`}>
                          {isIncome ? 'Income' : 'Expense'}
                        </span>
                      </div>

                      <div className={`text-right ${amountColor}`}>
                        <div className="text-lg font-bold">
                          {isIncome ? '+' : '-'}{formattedAmount}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
          {isSelected && (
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
                  <div className="flex justify-between items-center mb-6">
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

                  <div className="ctas mt-5 flex justify-end gap-4">
                    <button
                      className="px-4 py-2 bg-status-fail text-white rounded-lg hover:bg-status-fail-hover transition-all hover:shadow-lg"
                      onClick={(e) => {handleDelete(e, id)}}
                    > Delete
                    </button>

                    <button
                      className="px-4 py-2 bg-cta-primary text-white rounded-lg hover:bg-cta-primary-hover transition-all hover:shadow-lg"
                      onClick={(e) => handleEdit(e, id)}
                    > Edit
                    </button>

                  </div>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  )
}

export default page
