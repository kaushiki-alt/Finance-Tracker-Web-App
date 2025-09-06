"use client"
import React, { useEffect, useState } from 'react'
import Navbar from '../../component/Navbar'
import Image from 'next/image'
import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid } from 'recharts';
import { PieChart, Pie, Cell, ResponsiveContainer } from 'recharts';


const API_BASE_URL = 'http://localhost:5000'

const page = () => {
  const [transactions, setTransactions] = useState([])
  const [notes, setNotes] = useState([])
  // notes state
  const [content, setContent] = useState('')
  const [createdFor, setCreatedFor] = useState('')
  const [username, setUsername] = useState("");
  const [initialBalance, setInitialBalance] = useState(0)
  const [balance, setBalance] = useState(0)
  const [income, setIncome] = useState(0)
  const [expense, setExpense] = useState(0)
  const [balanceSeries, setBalanceSeries] = useState([])
  const incomeExpenseData = [
    { name: 'Income', value: income },
    { name: 'Expense', value: expense }
  ]

  const userInfo = async () => {
    const token =
      localStorage.getItem("access_token") ||
      sessionStorage.getItem("access_token");
    if (token) {
      console.log(token);

      try {
        const response = await fetch(`${API_BASE_URL}/me`, {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        const data = await response.json();
        console.log("User data:", data);
        setUsername(data.username);
        const initialBalanceValue = Number(data.initial_balance);
        setInitialBalance(initialBalanceValue);
        console.log("Initial balance set to:", initialBalanceValue);

        // Fetch transactions after user info is loaded with the correct initial balance
        await fetch_transactions(initialBalanceValue);
      } catch (err) {
        console.error("Error:", err);
      }
    }
  }

  const fetch_transactions = async (userInitialBalance = null) => {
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

        const totalIncome = data
          .filter(t => t.type.toLowerCase() === 'income')
          .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        const totalExpense = data
          .filter(t => t.type.toLowerCase() === 'expense')
          .reduce((sum, t) => sum + parseFloat(t.amount), 0);

        setIncome(totalIncome);
        setExpense(totalExpense);

        // Use the passed initialBalance or the state value
        const balanceToUse = userInitialBalance !== null ? userInitialBalance : initialBalance;
        const totalBalance = balanceToUse + totalIncome - totalExpense;
        setBalance(totalBalance);

        console.log('Balance calculation:', {
          initialBalance: balanceToUse,
          totalIncome,
          totalExpense,
          totalBalance
        });

        // Build balance over current month series
        const now = new Date();
        const monthStart = new Date(now.getFullYear(), now.getMonth(), 1);
        const nextMonthStart = new Date(now.getFullYear(), now.getMonth() + 1, 1);

        const txns = (data || []).map(t => ({
          ...t,
          dateObj: new Date(t.date)
        }));

        const priorIncome = txns
          .filter(t => t.dateObj < monthStart && (t.type || '').toLowerCase() === 'income')
          .reduce((s, t) => s + Number(t.amount), 0);

        const priorExpense = txns
          .filter(t => t.dateObj < monthStart && (t.type || '').toLowerCase() === 'expense')
          .reduce((s, t) => s + Number(t.amount), 0);

        const startingBalanceThisMonth = (userInitialBalance !== null ? userInitialBalance : initialBalance) + priorIncome - priorExpense;

        const monthTxns = txns.filter(t => t.dateObj >= monthStart && t.dateObj < nextMonthStart);

        const daysInMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0).getDate();
        const daily = Array.from({ length: daysInMonth }, (_, i) => ({
          day: i + 1,
          income: 0,
          expense: 0
        }));

        monthTxns.forEach(t => {
          const d = t.dateObj.getDate();
          if ((t.type || '').toLowerCase() === 'income') daily[d - 1].income += Number(t.amount);
          else daily[d - 1].expense += Number(t.amount);
        });

        let running = startingBalanceThisMonth;
        const series = daily.map(d => {
          running += d.income - d.expense;
          return { day: d.day, balance: running };
        });

        // Aggregate to weekly within current month (W1: days 1-7, W2: 8-14, ...)
        const maxWeek = Math.ceil(daysInMonth / 7);
        const weeklySeries = Array.from({ length: maxWeek }, (_, wi) => {
          const startDay = wi * 7 + 1;
          const endDay = Math.min((wi + 1) * 7, daysInMonth);
          const lastDayEntry = series[endDay - 1];
          return { week: `W${wi + 1}`, balance: lastDayEntry.balance };
        });

        // Prepend last week of previous month as W0 (balance at previous month end)
        const prevMonthEnd = new Date(now.getFullYear(), now.getMonth(), 0);
        const incomeUntilPrevEnd = txns
          .filter(t => t.dateObj <= prevMonthEnd && (t.type || '').toLowerCase() === 'income')
          .reduce((s, t) => s + Number(t.amount), 0);
        const expenseUntilPrevEnd = txns
          .filter(t => t.dateObj <= prevMonthEnd && (t.type || '').toLowerCase() === 'expense')
          .reduce((s, t) => s + Number(t.amount), 0);
        const balanceAtPrevWeekEnd = (userInitialBalance !== null ? userInitialBalance : initialBalance) + incomeUntilPrevEnd - expenseUntilPrevEnd;

        setBalanceSeries([{ week: 'W0', balance: balanceAtPrevWeekEnd }, ...weeklySeries]);

      } else {
        console.error("Failed to fetch transactions:", response.status, response.statusText);
      }
    } catch (err) {
      console.error('Network Error:', err);
    }
  }

  const fetch_notes = async () => {
    const token = localStorage.getItem("access_token");
    if (!token) return;

    try {
      const response = await fetch(`${API_BASE_URL}/notes`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
      });

      if (response.ok) {
        const data = await response.json();
        console.log("data", data)
        setNotes(data || []);
      } else {
        console.error("Failed to fetch notes:", response.status, response.statusText);
      }
    } catch (err) {
      console.error('Network Error:', err);
    }
  };

  const add_notes = async (e) => {
    e.preventDefault();

    const note = {
      content : content,
      created_for : createdFor,
    }

            const token = localStorage.getItem("access_token");
        try {
            const response = await fetch(`${API_BASE_URL}/notes`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(note)
            });

            const result = await response.json();
            if (response.ok) {
                console.log("Note added successfully");
                // Clear form after successful submission
                setContent('');
                setCreatedFor('');
            } else {
                console.log("Something went wrong !", result);
            }
        } catch (err) {
            console.error('Network Error:', err);
        }

  }

  useEffect(() => {
    userInfo();
    fetch_notes();
  }, [])

  // Recalculate balance when initialBalance changes
  useEffect(() => {
    if (initialBalance !== 0) {
      const totalBalance = initialBalance + income - expense;
      setBalance(totalBalance);
    }
  }, [initialBalance, income, expense])


  return (
    <div className="main-container flex gap-[40px] overflow-x-hidden">
      <Navbar />
      <div className="main flex flex-col mt-10 gap-8 w-full overflow-x-hidden mr-4 ml-[150px]">
        <div className="section-1">
          <div className='greetings flex flex-col gap-1 w-full'>
            <span className='font-semibold text-text-primary text-4xl'>
              Hii, {username}
            </span>          { /*username placeholder*/}
            <span className='text-text-secondary text-xl'>Lorem ipsum dolor sit amet.</span>
          </div>
        </div>
        <div className="section-2 flex gap-4 overflow-x-hidden overflow-y-auto items-stretch">
          <div className="summary-cards w-[30%] flex flex-col gap-4 flex-shrink-0 h-full justify-between">
            <div className='card rounded-lg text-text-primary py-5 bg-bg-secondary flex justify-around items-center text-2xl font-semibold border border-white/5 shadow-sm hover:shadow-md transition-shadow flex-1'>
              <div className="amount text-text-primary">₹{Number(balance).toLocaleString('en-IN')}</div>
              <div className="card-title text-text-secondary text-xl">Balance</div>

            </div>
            <div className='card rounded-lg text-text-primary py-5 bg-bg-secondary flex justify-around items-center text-2xl font-semibold border border-white/5 shadow-sm hover:shadow-md transition-shadow flex-1'>
              <div className="income text-status-success">₹{Number(income).toLocaleString('en-IN')}</div>
              <div className="card-title text-text-secondary text-xl">Income</div>

            </div>
            <div className='card rounded-lg text-text-primary py-5 bg-bg-secondary flex justify-around items-center text-2xl font-semibold border border-white/5 shadow-sm hover:shadow-md transition-shadow flex-1'>
              <div className="expense text-status-fail">₹{Number(expense).toLocaleString('en-IN')}</div>
              <div className="card-title text-text-secondary text-xl">Expense</div>

            </div>
          </div>
          <div className='graph-area flex gap-3 flex-1 overflow-auto h-full'>
            <div className="graph-1 rounded-lg p-4 min-w-[49%] bg-bg-secondary flex flex-col gap-2">
              <div className='graph-title text-xl text-text-primary font-medium'>Where you stand this month</div>
              <ResponsiveContainer width="100%" height={220}>
                <PieChart>
                  <Pie
                    data={incomeExpenseData}
                    dataKey="value"
                    nameKey="name"
                    cx="50%"
                    cy="50%"
                    outerRadius={100}
                    innerRadius={60}
                    fill="#8884d8"
                    stroke='none'
                  >
                    {incomeExpenseData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={index === 0 ? "#82ca9d" : "#ff6b6b"} />
                    ))}
                  </Pie>
                  <Tooltip />
                  {/* Center label */}
                  <text x="50%" y="50%" fill="#cbd5e1" textAnchor="middle" dominantBaseline="middle" fontSize="14">
                    Net: ₹{(income - expense).toLocaleString('en-IN')}
                  </text>
                </PieChart>
              </ResponsiveContainer>

            </div>
            <div className="graph-2 rounded-lg p-4 min-w-[49%] bg-bg-secondary flex flex-col gap-2">
              <div className='graph-title text-xl text-text-primary font-medium'>Your financial journey</div>
              <ResponsiveContainer width="100%" height={220}>
                <LineChart data={balanceSeries}>
                  <CartesianGrid strokeDasharray="3 3" strokeOpacity={0.15} />
                  <XAxis dataKey="week" />
                  <YAxis />
                  <Tooltip cursor={{ stroke: '#4f46e5', strokeOpacity: 0.2 }} />
                  <Line type="monotone" dataKey="balance" stroke="#4f46e5" strokeWidth={2} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>

          </div>
        </div>

        <div className="section-3 flex gap-4 overflow-hidden w-full">
          <div className="transaction-card w-[60%] rounded-lg p-4 bg-bg-secondary flex flex-col">
            <div className="title-bar flex text-xl text-text-primary font-medium justify-between">
              <div>Recent Transactions</div>
              <Link href={"/transactions"} className='text-text-primary'>
                <Image src="\Basic icons\next.svg" width={20} height={20} alt='next'></Image>

              </Link>
            </div>

            <div className="transaction-list flex flex-col gap-2 py-4 px-5 my-2 rounded-md text-text-secondary text-[18px]">
              <div className="grid grid-cols-[1fr_1fr_auto] text-lg items-center text-text-secondary/70 px-4 mb-1">
                <div>Date</div>
                <div>Type</div>
                <div className="justify-self-end">Amount</div>
              </div>
              {transactions.slice(0, 3).map((t, i) => {
                const isIncome = (t.type || '').toLowerCase() === 'income';
                const amountColor = isIncome ? 'text-status-success' : 'text-status-fail';
                const badgeColor = isIncome ? 'bg-status-success/15 text-status-success' : 'bg-status-fail/15 text-status-fail';
                const formattedAmount = `₹${Number(t.amount).toLocaleString('en-IN')}`;
                const formattedDate = t.date ? new Date(t.date).toLocaleDateString() : '';
                return (
                  <div
                    key={t.id ?? i}
                    className="grid grid-cols-[1fr_1fr_auto] items-center gap-4 px-4 py-3 rounded-md bg-gray4/5 hover:bg-gray4/10 transition-colors"
                  >
                    <div className="truncate tabular-nums">{formattedDate || t.date}</div>
                    <div>
                      <span className={`inline-flex items-center gap-2 px-3 py-1 rounded-full text-sm ${badgeColor}`}>
                        {isIncome ? 'Income' : 'Expense'}
                      </span>
                    </div>
                    <div className={`justify-self-end tabular-nums font-semibold ${amountColor}`}>
                      {isIncome ? '+' : '-'}{formattedAmount}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
          <div className="notes-card rounded-lg p-4 bg-bg-secondary flex flex-col w-[40%]">
            <div className="title text-xl text-text-primary font-medium">Notes to remember</div>
              {notes.map((note) => {
                return (
                  <>
                  <div className="flex justify-between">
              <div className="date">{note.created_for}</div>
              <div className="content">{note.content}</div>
            </div>
              </>
                )
              })}

          </div>
        </div>


      </div>
    </div>



  )
}

export default page


// eye icon
// redirecting to dashboard message on login page
// added transaction message
// delete transaction confirmation
// navbar icon click and hover refinement


// ui for notes-section