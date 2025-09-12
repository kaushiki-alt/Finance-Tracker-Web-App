'use client'

import BellIcon from '@/public/svgs/bell.svg'
import React, { useState, useEffect } from 'react'
import Navbar from '@/component/Navbar'

const API_BASE_URL = 'http://localhost:5000'


const page = () => {
    const [notes, setNotes] = useState([])
    const [date, setDate] = useState('')
    const [content, setContent] = useState('')
    const [isSelected, setIsSelected] = useState(false)
    const [selectedNote, setSelectedNote] = useState(null)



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
                fetch_notes();
            } else {
                console.log("Something went wrong !", result);
            }
        } catch (err) {
            console.error('Network Error:', err);
        }
    }

    const closeEditModal = () => {
        setIsSelected(false);
        setSelectedNote(null);
        // Clear form fields to avoid carrying over state to the "add note" form
        setContent('');
        setDate('');
    }

    const editOrDelete = (e, idToEditOrDelete) => {
        e.preventDefault();
        setIsSelected(true);

        const selected = notes.find(t => t.id === idToEditOrDelete)
        setSelectedNote(selected)
        setDate(selected?.created_for ? new Date(selected.created_for).toISOString().split('T')[0] : '');
        setContent(selected?.content || '');
    }

    const handleDelete = async (e, idToDelete) => {
        e.preventDefault();
        const token = localStorage.getItem("access_token");
        try {
            const response = await fetch(`${API_BASE_URL}/notes/${idToDelete}`, {
                method: 'DELETE',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },

            });
            if (response.ok) {
                fetch_notes()
                console.log("Notes Delted successfully");
                closeEditModal();
            } else {
                console.log("Something went wrong!");
            }
        } catch (err) {
            console.error('Network Error:', err);
        }
    }

    const handleEdit = async (e, idToEdit) => {
        const updated_data = {
            content: content,
            created_for: date
        }
        const token = localStorage.getItem("access_token");
        console.log(updated_data);
        try {
            const response = await fetch(`${API_BASE_URL}/notes/${idToEdit}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json',
                    'Authorization': `Bearer ${token}`
                },
                body: JSON.stringify(updated_data)
            });

            if (response.ok) {
                const result = await response.json();
                console.log("Note updated successfully", result);
                closeEditModal();
                fetch_notes();
            } else {
                const result = await response.json();
                console.log("Something went wrong!", result);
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
                                <label htmlFor="content" className="block text-lg font-medium text-text-secondary mb-1">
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
                    <h2 className="text-2xl font-semibold text-text-primary mb-6">All Notes</h2>
                    {notes.length === 0 ? (
                        <div className="text-center py-16">
                            <div className="w-24 h-24 mx-auto mb-4 bg-text-secondary/10 rounded-full flex items-center justify-center">
                                <svg className="w-12 h-12 text-text-secondary/40" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                                </svg>
                            </div>
                            <h4 className="text-xl font-semibold text-text-primary mb-2">No Notes found</h4>
                            <p className="text-text-secondary/70">Add a notes </p>
                        </div>
                    ) : (
                        <>
                            <div className={`fetched-notes grid gap-4 bg-bg-secondary ${isSelected ? "opacity-30" : "opacity-100"}`}>
                                {notes.map((note) => (
                                    <div key={note.id} className='bg-gray4/5 hover:bg-gray4/10 transition-colors p-4 rounded-md w-full break-words hover:shadow-lg' onClick={(e) => editOrDelete(e, note.id)}>
                                        <div className="note-header flex justify-between">
                                            <div className='text-text-secondary'>{note.created_at ? new Date(note.created_at).toLocaleDateString('en-US', {
                                                year: 'numeric',
                                                month: 'short',
                                                day: 'numeric'
                                            }) : ''}</div>
                                            <div className='created-for flex gap-1'>
                                                <BellIcon width={20} height={20} alt='bell-icon' className="icon-primary" />
                                                <div className='text text-text-secondary '>{note.created_for ? new Date(note.created_for).toLocaleDateString('en-US', {
                                                    year: 'numeric',
                                                    month: 'short',
                                                    day: 'numeric'
                                                }) : ''}</div>
                                            </div>

                                        </div>

                                        <div className="separator border-1 border-t-gray4 opacity-10 mt-1 mb-3"></div>
                                        <div className="content text-text-primary">{note.content}</div>
                                    </div>
                                ))}
                            </div>

                            {isSelected && (
                                <>
                                    {/* Overlay */}
                                    <div
                                        className="fixed inset-0 bg-transparent bg-opacity-30"
                                        onClick={closeEditModal}
                                    ></div>

                                    {/* Modal */}
                                    <div className="fixed inset-0 flex items-center justify-center">
                                        <div
                                            className="bg-bg-navbar rounded-xl shadow-xl p-6 px-10 max-w-[90vw] max-h-[90vh] overflow-y-auto"
                                            onClick={(e) => e.stopPropagation()}
                                        >
                                            <div className="flex justify-between items-center mb-6">
                                                <h2 className="text-2xl font-semibold text-text-primary">Edit Note</h2>
                                                <button
                                                    onClick={closeEditModal}
                                                    className="text-gray-400 hover:text-gray-600 text-2xl font-bold"
                                                >
                                                    ×
                                                </button>
                                            </div>
                                            <div className='form'>
                                                <form action="submit" className='flex gap-8 items-center'>
                                                    <div className="form-group">
                                                        <label htmlFor="content" className="block text-lg font-medium text-text-secondary mb-1">
                                                            Content
                                                        </label>
                                                        <input
                                                            type="text"
                                                            value={content}
                                                            name="content"
                                                            id="content"
                                                            placeholder='Enter the content'
                                                            onChange={(e) => setContent(e.target.value)}
                                                            className='w-full px-6 py-4 text-lg text-text-secondary border border-border-fields rounded-xl focus:outline-none hover:shadow-md transition-all duration-200 shadow-sm'
                                                            required
                                                        />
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
                                                    onClick={(e) => { handleDelete(e, selectedNote?.id) }}
                                                > Delete
                                                </button>

                                                <button
                                                    className="px-4 py-2 bg-cta-primary text-white rounded-lg hover:bg-cta-primary-hover transition-all hover:shadow-lg"
                                                    onClick={(e) => handleEdit(e, selectedNote?.id)}> Edit
                                                </button>

                                            </div>
                                        </div>
                                    </div>
                                </>
                            )}

                        </>
                    )}
                </div>

            </div>
        </div>

    )
}

export default page
