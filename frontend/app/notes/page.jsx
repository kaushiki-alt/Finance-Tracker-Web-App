'use client'

import React, { useState, useEffect } from 'react'
import Navbar from '@/component/Navbar'

const API_BASE_URL = 'http://localhost:5000'


const page = () => {
    const [notes, setNotes] = useState([])
    const [date, setDate] = useState('')
    const [content, setContent] = useState('')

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

    useEffect(() => {
        fetch_notes();
    }, [])

    const add_notes = async (e) => {
        e.preventDefault();

        const note = {
            content: content,
            created_for: date,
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
                <div className="section-1 bg-bg-secondary rounded-md p-6 ">
                    <h2 className="text-2xl font-semibold text-text-primary mb-6">Add Note</h2>
                    <div className='form w-full'>
                        <form action="submit" className='flex gap-8 items-center w-full' onSubmit={add_notes}>
                            <div className="form-group w-1/3">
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

                            <div className="form-group  w-2/3">
                                <label htmlFor="amount" className="block text-lg font-medium text-text-secondary mb-1">
                                    Content
                                </label>
                                <input
                                    type="text"
                                    value={content}
                                    name="content"
                                    id="content"
                                    placeholder='Write your note'
                                    onChange={(e) => setContent(e.target.value)}
                                    className='w-full px-6 py-4 text-lg text-text-secondary border border-border-fields rounded-xl focus:outline-none hover:shadow-md transition-all duration-200 shadow-sm'
                                    required
                                />
                            </div>

                            <div className='w-auto h-full flex items-center'>
                                <button
                                    className="px-4 py-2 bg-cta-primary text-white rounded-lg hover:bg-cta-primary-hover transition-all hover:shadow-lg"
                                > Add
                                </button>
                            </div>


                        </form>

                    </div>
                </div>

                <div className="section-2 bg-bg-secondary rounded-md p-6 ">
                    <div className="fetched-notes">
                        {notes.map((note) => {
                            return (
                                <div>
                                    <div>{note.created_for}</div>
                                    <div className="content">{note.content}</div>
                                </div>
                            )
                        })}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default page
