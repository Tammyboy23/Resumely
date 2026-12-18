import {Bell, ChevronRightIcon, FileText, GitPullRequestCreate, Headset, SunMoon, User} from 'lucide-react'
import { useState } from 'react';
function Profile(){
    const [darkmode, setdarkmode] = useState(false);
    return(
        <div className="mx-auto max-w-[1120px] animate-[page-in_340ms_ease_both]">
            {/* PROFILE TAB */}
            <p className="text-[10px] font-bold tracking-[1.15px] text-[#82908a]">ACCOUNTS & SETTINGS</p>
            <h1 className="mt-[10px] mb-3 wrap-anywhere font-grotesk font-bold text-[38px] leading-[1.12] text-[#202b28] max-[680px]:text-[34px]">Profile</h1>
            <div className="relative overflow-hidden bg-[#2e775b] flex p-8 rounded-3xl flex items-center gap-3">
                {/* Pattern decoration */}
                <div className="pointer-events-none absolute inset-0 overflow-hidden">
                    <div className="absolute -right-20 -top-40 h-[400px] w-[600px] rotate-[-25deg] rounded-[50%] border-[55px] border-emerald-200/40" />
                    <div className="absolute -right-10 -top-32 h-[400px] w-[600px] rotate-[-25deg] rounded-[50%] border-[55px] border-emerald-300/30" />
                    <div className="absolute -right-20 -bottom-64 h-[400px] w-[600px] rounded-fu;; bg-emerald-100/10 blur-3xl" />
                </div>
                {/* Profile details */}
                <div className="relative z-10 flex items-center gap-5">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-500 text-2xl font-bold text-white max-md:w-19 max-md:h-15">
                        TF
                    </div>
                    <div className="">
                        <h2 className="text-2xl font-bold text-white">
                            Fagboyegun Oluwatamilore
                        </h2>
                        <p className="text-zinc-200 text-sm">
                            @tammy23 . Joined OCtober 2025
                        </p>
                    </div>
                </div>
            </div>
            {/* Tabs */}
            <div className="my-6 flex flex-col px-4 bg-white rounded-xl">
                <div className="flex justify-between items-center py-4 cursor-pointer">
                    <div className="flex"><span className='mr-7'>< User size={20}/></span><h4 className=" font-lexend">Profile Details</h4></div>
                    <span className="font-bold">< ChevronRightIcon/></span>
                </div>
                <hr className="border-b border-slate-200 ml-12" />
                <div className="flex justify-between items-center py-4 cursor-pointer">
                    <div className="flex"><span className='mr-7'>< Bell size={20}/></span><h4 className=" font-lexend">Notifications</h4></div>
                    <span className="font-bold">< ChevronRightIcon/></span>
                </div>
            </div>
            {/* 2nd tabs */}
            <div className="my-6 flex flex-col px-4 bg-white rounded-xl">
                <div className="flex justify-between items-center py-4 cursor-pointer">
                    <div className="flex"><span className='mr-7'>< SunMoon size={20}/></span><h4 className=" font-lexend">Dark Mode</h4></div>
                    <button 
                        type='button'
                        role='switch'
                        aria-checked={darkmode}
                        onClick={() => setdarkmode(!darkmode)}
                        className={`relative h-6 w-11 rounded-full transition-colors duration-200 ${ darkmode? "bg-emerald-600" : "bg-gray-300"}`}>
                        <span className={`absolute left-0.5 top-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${darkmode? "translate-x-5": "translate-x-0"}`} />
                    </button>
                </div>
                <hr className="border-b border-slate-200 ml-12" />
                <div className="flex justify-between items-center py-4 cursor-pointer">
                    <div className="flex"><span className='mr-7'>< Headset size={20}/></span><h4 className=" font-lexend">Help & Support</h4></div>
                    <span className="font-bold">< ChevronRightIcon/></span>
                </div>
                <hr className="border-b border-slate-200 ml-12" />
                <div className="flex justify-between items-center py-4 cursor-pointer">
                    <div className="flex"><span className='mr-7'>< FileText size={20}/></span><h4 className=" font-lexend">Terms & Conditions</h4></div>
                    <span className="font-bold">< ChevronRightIcon/></span>
                </div>
            </div>
        </div>
    )
}
export default Profile;