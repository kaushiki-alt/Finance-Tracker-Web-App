'use client'
import React from 'react'
import Link from 'next/link'
import Image from 'next/image';

import { useTheme } from "next-themes";
import DashboardIcon from '@/public/svgs/Dashboard.svg';
import TransactionIcon from '@/public/svgs/Transaction.svg';
import AddIcon from '@/public/svgs/Add.svg';
import NoteIcon from '@/public/svgs/Note.svg';
import BudgetIcon from '@/public/svgs/Budget.svg';
import ProfileIcon from '@/public/svgs/profile.svg';
import SettingsIcon from '@/public/svgs/Settings.svg';
import HelpIcon from '@/public/svgs/Help.svg';
import ThemeIcon from '@/public/svgs/Theme.svg';
import LogoutIcon from '@/public/svgs/Logout.svg';

const Navbar = () => {
    const { theme, setTheme } = useTheme();
const ToggleTheme =() => {
    console.log('toggling...');
    
    setTheme(theme === "light" ? "dark" : "light")
    console.log('toggled');
    
}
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
                                <Image src={DashboardIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                            </Link>
                        </div>
                        <div className="transaction-list">
                            <Link href="/transactions" aria-label='Access the transactions'>
                                <Image src={TransactionIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                            </Link>
                        </div>
                        <div className="transaction-add">
                            <Link href="/add-transaction" aria-label="Add new transactions">
                                <Image src={AddIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                            </Link>
                        </div>

                        <div className="graphs">
                            <Link href='/notes' aria-label='Go to notes'>
                                <Image src={NoteIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                            </Link>
                        </div>

                        <div className="wallet">
                                <Image src={BudgetIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                        </div>
                    </div>
                    <div className="separator border-1 border-t-gray4 opacity-10"></div>
                    <div className="section-2 flex flex-col gap-7 items-center">

                        <div className="Profile">
                            <Image src={ProfileIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                        </div>
                        <div className="settings">
                            <Image src={SettingsIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                        </div>
                        <div className="help">
                            <Image src={HelpIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                        </div>
                        <div className="theme" onClick={ToggleTheme}>
                            <Image src={ThemeIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                        </div>
                    </div>
                    <div className="separator border-1 border-t-gray4 opacity-10"></div>

                    <div className="section-3 flex flex-col gap-7 items-center">

                        <div className="logout">
                            <Image src={LogoutIcon} width={24} height={24} alt='dashboard' className='shadow-sm hover:shadow-lg transition-shadow'/>
                        </div>
                    </div>
                    </div>
            </nav>

        </div >

                
    )
}

export default Navbar
