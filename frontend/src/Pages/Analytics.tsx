import {FileText, Gauge, Send, ScanText, ChevronLeft}from 'lucide-react' 
import { Link } from 'react-router-dom';
function Analytics(){
    const boardStats = [
    {
        label: 'Resumes Overall',
        value: '0',
        detail: '/100',
        icon: Gauge,
        iconClass: 'bg-[#e4f2e8] text-[#34745a]',
    },
    {
        label: 'Resumes Analyzed',
        value: '0',
        detail: 'Total Analyzed',
        icon: FileText,
        iconClass: 'bg-[#e4f2e8] text-[#34745a]',
    },
    {
        label: 'ATS compatibility',
        value: '0',
        detail: '/100',
        icon: ScanText,
        iconClass: 'bg-[#e4f2e8] text-[#34745a]',
    },
    {
        label: 'Applications',
        value: '0',
        detail : 'Jobs Applied to ',
        icon: Send,
        iconClass: 'bg-[#e4f2e8] text-[#34745a]',
    },
]
    return(
        <div className="mx-auto max-w-[1120px] animate-[page-in_340ms_ease_both]">
            <div className="flex gap-8">
                <Link to="/dashboard" className='flex justify-center items-center rounded-full'>< ChevronLeft/></Link>
                <div className="flex flex-col">
                    <h1 className="mt-[10px] wrap-anywhere font-[family-name:var(--font-display)] text-[clamp(32px,3.2vw,43px)] leading-[1.12] text-[#202b28] max-[680px]:max-w-[460px] max-[680px]:text-4xl max-[380px]:text-[32px] font-lexend font-bold">Analytics</h1>
                    <p className="mt-[11px] max-w-[530px] wrap-anywhere text-[13px] leading-[1.7] text-[#78827e] max-[680px]:text-xs">Track your Resume Performance and Progress.</p>
                </div>
            </div>
                    {/* Board Stats */}
                    <section className="mt-[34px] grid grid-cols-4 gap-[15px] max-[680px]:mt-6 max-[680px]:grid-cols-2 max-[680px]:gap-[10px]" aria-label="Workspace summary">
                        {boardStats.map(({ label, value, detail, icon: Icon, iconClass, isNextStep }) => (
                            <article key={label} className={` flex  flex-col justify-between min-h-[134px] rounded-xl border border-[#e6ebe7] bg-white p-[18px] max-[680px]:min-h-[122px] max-[680px]:p-[14px] ${isNextStep ? 'max-[680px]:col-span-full max-[680px]:min-h-[100px]' : ''}`}>
                                <div className="flex justify-between">
                                    <p className={`mt-[13px] text-[11px] text-[#75817b] ${isNextStep ? 'max-[680px]:mt-0' : ''}`}>{label}</p>
                                    <span className={`grid size-[33px] place-items-center rounded-[9px] ${iconClass} ${isNextStep ? 'max-[680px]:float-left max-[680px]:mr-[11px]' : ''}`}><Icon size={18} /></span>
                                    
                                </div>
                                <p className={`mt-1 font-bold text-[#26332e] font-jetbrains ${isNextStep ? 'text-[15px] max-[680px]:mt-[6px]' : 'text-[21px]'}`}>
                                    {value} {detail && <span className="text-[11px] font-normal text-[#8a938e]">{detail}</span>}
                                </p>
                            </article>
                        ))}
            </section>
        </div>
    )
}
export default Analytics;