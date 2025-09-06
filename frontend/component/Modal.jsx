import React from 'react'

const Modal = ({ isOpen, onClose, children }) => {

    if (!isOpen) {
        return null;
    }

    return (
        <div>
<div className='bg-overlay fixed top-0 bottom-0 left-0 right-0 bg-[rgba(0,0,0,0.75)] flex justify-center items-center z-[1000]'></div>
<div className='content-box'></div>
        </div>
    )
}

export default Modal
