import React from 'react'
import Image from 'next/image'
import Link from 'next/link'

const Navbar = () => {
    return (
        <div className='fixed left-0 top-0 h-screen'>
            <nav className='rounded-xl bg-bg-navbar flex flex-col w-30 min-h-screen'>
                <div className='flex flex-col gap-7'>

                    <div className="m-0 mt-[60px] mb-[24px] flex flex-col items-center">
                        <div>Logo</div>     {/*change this to Image tag*/}
                    </div>
                    <div className="section-1 flex flex-col gap-7 items-center">
                        <div className="dashboard">
                            <Link href="/Dashboard" aria-label="Go to Dashboard">
                                <Image src='\svgs\Dashboard.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                            </Link>
                        </div>
                        <div className="transaction-list">
                            <Link href="/transactions" aria-label='Access the transactions'>
                                <Image src='\svgs\Transaction.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                            </Link>
                        </div>
                        <div className="transaction-add">
                            <Link href="/add-transaction" aria-label="Add new transactions">
                                <Image src='\svgs\Add.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                            </Link>
                        </div>

                        <div className="graphs">
                            <Link href='/graphs' aria-label='Go to Graphs'>
                                <Image src='\svgs\Graphs.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                            </Link>
                        </div>

                        <div className="wallet">
                            <Link href='/notes' aria-label='go to notes'>
                                <Image src='\svgs\Budget.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                            </Link>
                        </div>
                    </div>
                    <div className="separator border-1 border-t-gray4 opacity-10"></div>
                    <div className="section-2 flex flex-col gap-7 items-center">

                        <div className="Profile">
                            <Image src='\svgs\profile.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                        </div>
                        <div className="settings">
                            <Image src='\svgs\Settings.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                        </div>
                        <div className="help">
                            <Image src='\svgs\Help.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                        </div>
                        <div className="theme">
                            <Image src='\svgs\Theme.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                        </div>
                    </div>
                    <div className="separator border-1 border-t-gray4 opacity-10"></div>

                    <div className="section-3 flex flex-col gap-7 items-center">

                        <div className="logout">
                            <Image src='\svgs\Logout.svg' width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'></Image>
                        </div>
                    </div>
                </div>
            </nav>

        </div >
    )
}

export default Navbar



// deal with the toggle theme. hence work on colors, too, wherever needed;