import { Outlet, useLocation } from 'react-router-dom'
import Sidebar from '../components/Sidebar'
import BottomBar from '../components/Bottombar'
import { Bell, FileText } from 'lucide-react'

const pageTitles: Record<string, string> = {
    '/dashboard': 'Overview',
    '/dashboard/jobs': 'Job tracker',
    '/dashboard/create': 'Create resume',
    '/dashboard/profile': 'Profile',
}

function DashboardLayout() {
    const location = useLocation()

    return (
        <div className="flex min-h-screen">
            <Sidebar />
            <div className="ml-[248px] min-h-screen w-[calc(100%-248px)] max-[900px]:ml-[214px] max-[900px]:w-[calc(100%-214px)] max-[680px]:ml-0 max-[680px]:w-full">
                <header className="flex w-full justify-between z-100 fixed bg-white mb-5 h-[72px] items-center justify-between border-b border-[#e8ece8] bg-white px-[45px] max-[900px]:px-7 max-[680px]:h-[58px] max-[680px]:px-5 max-[380px]:px-[15px]">
                    <div className=" flex items-center gap-2"><span className="bg-[#2e775b] rounded-xl p-2 text-white">< FileText size={20}/></span><p className="text-xl font-lexend font-semibold">ResuKit</p></div>
                    <button className="">< Bell size={20}/></button>
                </header>
                <main className="mx-auto w-full mt-12 max-w-[1440px] px-[45px] pt-10 pb-14 max-[900px]:px-7 max-[900px]:pt-8 max-[900px]:pb-11 max-[680px]:px-5 max-[680px]:pt-7 max-[680px]:pb-[100px] max-[380px]:px-[15px]">
                    <Outlet />
                </main>
            </div>
            <BottomBar />
        </div>
    )
}
export default DashboardLayout