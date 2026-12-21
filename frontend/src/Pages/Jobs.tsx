import { ArrowRight, Bookmark, BriefcaseBusiness, ExternalLink, MapPin, Search, Wallet } from 'lucide-react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'

const tabs = ['Saved', 'Find']
const savedJobsKey = 'resumely-saved-jobs'

interface JobListing {
    id: string;
    title: string;
    company: string;
    category: string;
    location: string;
    employmentType: string;
    jobTypeText: string;
    salaryText: string;
    url: string;
    description: string;
    postedDate: string;
    postedAgo: string;
    featured: boolean;
}

function isRecord(value: unknown): value is Record<string, unknown> {
    return typeof value === 'object' && value !== null && !Array.isArray(value)
}

function readText(value: unknown): string {
    if (typeof value === 'string' || typeof value === 'number') return String(value)
    if (isRecord(value)) {
        const nestedValue = value.name ?? value.title ?? value.label
        return typeof nestedValue === 'string' ? nestedValue : ''
    }
    return ''
}

function firstText(record: Record<string, unknown>, keys: string[]): string {
    for (const key of keys) {
        const text = readText(record[key])
        if (text) return text
    }
    return ''
}

function normalizeJob(value: unknown, index: number): JobListing | null {
    if (!isRecord(value)) return null

    const title = firstText(value, ['title', 'job_title', 'position', 'role', 'name'])
    const company = firstText(value, ['company', 'company_name', 'employer', 'organization'])
    if (!title && !company) return null

    const url = firstText(value, ['url', 'job_url', 'link', 'apply_url', 'application_url'])
    const location = firstText(value, ['location', 'job_location', 'city', 'workplace'])
    const description = firstText(value, ['description', 'summary', 'snippet'])
    const id = firstText(value, ['id', 'job_id']) || url || `${title.toLowerCase()}|${company.toLowerCase()}|${location.toLowerCase()}|${index}`

    return {
        id,
        title: title || 'Untitled role',
        company: company || 'Company not listed',
        category: firstText(value, ['category', 'industry']),
        location,
        employmentType: firstText(value, ['employment_type', 'employmentType']),
        jobTypeText: firstText(value, ['job_type_text', 'jobTypeText']),
        salaryText: firstText(value, ['salary_text', 'salaryText']),
        url,
        description,
        postedDate: firstText(value, ['posted_date', 'date_posted', 'posted_at', 'created_at', 'published_at']),
        postedAgo: firstText(value, ['posted_ago', 'postedAgo']),
        featured: value.is_featured === true || value.featured === true,
    }
}

function JobSkeleton() {
    return (
        <div className="divide-y divide-[#eef1ee]" role="status" aria-label="Loading job listings">
            {Array.from({ length: 5 }, (_, index) => (
                <div key={index} className="grid grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)_auto] items-center gap-5 px-5 py-5 max-[680px]:mx-3 max-[680px]:my-3 max-[680px]:grid-cols-[minmax(0,1fr)_auto] max-[680px]:gap-3 max-[680px]:rounded-lg max-[680px]:border max-[680px]:border-[#e8ede9] max-[680px]:bg-[#fcfdfc] max-[680px]:p-4">
                    <div className="min-w-0 space-y-3">
                        <div className="h-4 w-3/5 animate-pulse rounded bg-[#e8ede9]" />
                        <div className="h-3 w-2/5 animate-pulse rounded bg-[#edf1ed]" />
                        <div className="flex gap-2">
                            <div className="h-5 w-20 animate-pulse rounded bg-[#edf1ed]" />
                            <div className="h-5 w-24 animate-pulse rounded bg-[#edf1ed]" />
                        </div>
                    </div>
                    <div className="space-y-3 max-[680px]:col-span-2 max-[680px]:row-start-2">
                        <div className="h-3 w-24 animate-pulse rounded bg-[#e8ede9]" />
                        <div className="h-3 w-32 animate-pulse rounded bg-[#edf1ed]" />
                    </div>
                    <div className="h-8 w-[68px] animate-pulse rounded bg-[#edf1ed] max-[680px]:col-start-2 max-[680px]:row-start-1" />
                    <span className="sr-only">Loading jobs...</span>
                </div>
            ))}
        </div>
    )
}

function extractListings(payload: unknown, depth = 0): JobListing[] {
    if (Array.isArray(payload)) {
        return payload.map(normalizeJob).filter((job): job is JobListing => job !== null)
    }
    if (!isRecord(payload) || depth >= 3) return []

    for (const key of ['jobs', 'results', 'data', 'items', 'records']) {
        if (payload[key] !== undefined) {
            const listings = extractListings(payload[key], depth + 1)
            if (listings.length > 0) return listings
        }
    }
    return []
}

function loadSavedJobs(): JobListing[] {
    try {
        const stored = localStorage.getItem(savedJobsKey)
        const parsed: unknown = stored ? JSON.parse(stored) : []
        return Array.isArray(parsed) ? parsed.filter(isRecord) as unknown as JobListing[] : []
    } catch {
        return []
    }
}

function Jobs() {
    const [active, setActive] = useState(0)
    const [jobs, setJobs] = useState<JobListing[]>([])
    const [savedJobs, setSavedJobs] = useState<JobListing[]>(loadSavedJobs)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState('')
    const [refreshKey, setRefreshKey] = useState(0)

    useEffect(() => {
        let cancelled = false

        async function fetchJobs() {
            setLoading(true)
            setError('')
            try {
                const response = await fetch('http://localhost:8000/jobs')
                if (!response.ok) throw new Error(`Could not load jobs (${response.status}).`)
                const listings = extractListings(await response.json())
                if (!cancelled) setJobs(listings)
            } catch (fetchError) {
                if (!cancelled) setError(fetchError instanceof Error ? fetchError.message : 'Could not load jobs.')
            } finally {
                if (!cancelled) setLoading(false)
            }
        }

        void fetchJobs()
        return () => { cancelled = true }
    }, [refreshKey])

    useEffect(() => {
        localStorage.setItem(savedJobsKey, JSON.stringify(savedJobs))
    }, [savedJobs])

    const visibleJobs = active === 0 ? savedJobs : jobs

    function toggleSaved(job: JobListing) {
        setSavedJobs((current) => current.some((saved) => saved.id === job.id)
            ? current.filter((saved) => saved.id !== job.id)
            : [...current, job])
    }

    return (
        <div className="mx-auto max-w-[1120px] animate-[page-in_340ms_ease_both]">
            <section className="mb-7 flex items-end justify-between gap-6 max-[680px]:flex-col max-[680px]:items-start max-[680px]:gap-[18px]">
                <div>
                    <p className="text-[10px] font-bold tracking-[1.15px] text-[#82908a]">STAY ORGANIZED</p>
                    <h1 className="mt-[10px] wrap-anywhere font-lexend font-bold text-[38px] leading-[1.12] text-[#202b28] max-[680px]:text-[34px]">Job tracker</h1>
                    <p className="mt-[11px] max-w-[530px] wrap-anywhere text-[13px] leading-[1.7] text-[#78827e] max-[680px]:text-xs">Keep the roles you are interested in all in one place.</p>
                </div>
            </section>
            <div className="relative mx-auto mb-2 flex w-full max-w-[360px] rounded-full bg-gray-100 p-1" role="tablist" aria-label="Job listings">
                <div className="absolute bottom-1 left-1 top-1 w-[calc(50%-2.67px)] rounded-full bg-[#2e775b] transition-transform duration-300 ease-in-out" style={{ transform: `translateX(${active * 100}%)` }} />
                {tabs.map((tab, index) => (
                    <button key={tab} type="button" role="tab" aria-selected={active === index} onClick={() => setActive(index)} className={`relative z-10 flex-1 cursor-pointer py-3 text-sm font-semibold font-lexend ${active === index ? 'text-white' : 'text-gray-500'}`}>
                        {tab}{index === 0 && savedJobs.length > 0 ? ` (${savedJobs.length})` : ''}
                    </button>
                ))}
            </div>
            {active === 1 && (
                <label className="mx-auto mb-3 flex min-h-11 w-full max-w-[620px] items-center gap-2.5 rounded-lg border border-[#dfe7e1] bg-white px-3.5 text-[#78827e] transition focus-within:border-[#78a58a] focus-within:ring-2 focus-within:ring-[#e5f0e8]">
                    <Search size={17} aria-hidden="true" />
                    <input
                        type="search"
                        aria-label="Search jobs"
                        readOnly
                        className="min-w-0 flex-1 bg-transparent text-xs text-[#26332e] outline-none placeholder:text-[#9aa39e]"
                    />
                </label>
            )}
            <section className="min-h-[380px] overflow-hidden rounded-md border border-[#e6ebe7] bg-white">
                <div className="grid grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)_auto] border-b border-[#e8ece8] px-5 py-4 text-[9px] font-bold tracking-[.8px] text-[#8a938e] max-[680px]:hidden">
                    <span>OPPORTUNITY</span><span className="max-[680px]:hidden">LOCATION & PAY</span><span className="max-[680px]:hidden">SAVE</span>
                </div>
                {active === 1 && loading ? (
                    <JobSkeleton />
                ) : active === 1 && error ? (
                    <div className="flex min-h-[315px] flex-col items-center justify-center px-5 text-center">
                        <p className="text-sm font-semibold text-[#35413b]">Could not load jobs</p>
                        <p className="mt-2 max-w-[360px] text-xs leading-relaxed text-[#87918b]">{error} Check that the backend is running, then try again.</p>
                        <button type="button" onClick={() => setRefreshKey((key) => key + 1)} className="mt-4 inline-flex items-center gap-1.5 text-xs font-semibold text-[#347456]">Try again <ArrowRight size={14} /></button>
                    </div>
                ) : visibleJobs.length > 0 ? (
                    <div>
                        {visibleJobs.map((job) => {
                            const isSaved = savedJobs.some((saved) => saved.id === job.id)
                            return (
                                <article key={job.id} className="grid grid-cols-[minmax(0,1.8fr)_minmax(0,1fr)_auto] items-center gap-5 border-b border-[#eef1ee] px-5 py-5 last:border-b-0 max-[680px]:mx-3 max-[680px]:my-3 max-[680px]:grid-cols-[minmax(0,1fr)_auto] max-[680px]:gap-x-3 max-[680px]:gap-y-3 max-[680px]:rounded-lg max-[680px]:border max-[680px]:border-[#e8ede9] max-[680px]:bg-[#fcfdfc] max-[680px]:p-4">
                                    <div className="min-w-0">
                                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                                            {job.url ? <a href={job.url} target="_blank" rel="noreferrer" className="inline-flex max-w-full items-center gap-1 text-[13px] font-semibold leading-snug text-[#2e6048] hover:underline max-[680px]:text-[14px]"><span className="wrap-anywhere">{job.title}</span><ExternalLink className="shrink-0" size={12} /></a> : <p className="wrap-anywhere text-[13px] font-semibold leading-snug text-[#35413b] max-[680px]:text-[14px]">{job.title}</p>}
                                            {job.featured && <span className="rounded-sm bg-[#f7efe0] px-1.5 py-0.5 text-[9px] font-semibold text-[#896b34]">Featured</span>}
                                        </div>
                                        <p className="mt-1 text-[11px] text-[#59665f] max-[680px]:text-xs">{job.company}</p>
                                        <div className="mt-2 flex flex-wrap gap-1.5">
                                            {(job.jobTypeText || job.employmentType) && <span className="rounded-sm bg-[#edf3ee] px-2 py-1 text-[9px] font-medium text-[#456851] max-[680px]:text-[10px]">{job.jobTypeText || job.employmentType.replaceAll('_', ' ')}</span>}
                                            {job.category && <span className="max-w-full rounded-sm bg-[#f2f4f2] px-2 py-1 text-[9px] font-medium text-[#68746d] max-[680px]:text-[10px]">{job.category}</span>}
                                        </div>
                                        {job.description && <p className="mt-2 line-clamp-3 max-w-[620px] text-[10px] leading-[1.6] text-[#87918b] max-[680px]:text-[11px]">{job.description}</p>}
                                    </div>
                                    <div className="min-w-0 space-y-2 max-[680px]:col-span-2 max-[680px]:row-start-2 max-[680px]:flex max-[680px]:flex-wrap max-[680px]:items-center max-[680px]:gap-x-3 max-[680px]:gap-y-1.5 max-[680px]:border-t max-[680px]:border-[#edf1ed] max-[680px]:pt-3">
                                        {job.location && <p className="flex items-center gap-1.5 truncate text-[10px] text-[#68746d] max-[680px]:text-[11px]"><MapPin className="shrink-0" size={12} />{job.location}</p>}
                                        <p className="flex items-center gap-2">< Wallet size={10}/>{job.salaryText && <p className="text-[11px] font-semibold text-[#35413b] max-[680px]:text-xs">{job.salaryText}</p>}</p>
                                        {(job.postedAgo || job.postedDate) && <p className="text-[10px] text-[#929b95] max-[680px]:w-full">Posted {job.postedAgo || job.postedDate}</p>}
                                    </div>
                                    <button type="button" onClick={() => toggleSaved(job)} aria-label={isSaved ? `Remove ${job.title} from saved jobs` : `Save ${job.title}`} aria-pressed={isSaved} className={`inline-flex size-9 shrink-0 items-center justify-center gap-1.5 rounded-md transition max-[680px]:col-start-2 max-[680px]:row-start-1 max-[680px]:self-start ${isSaved ? 'bg-[#eaf2ec] text-[#2e775b]' : 'text-[#6b7770] hover:bg-[#f1f5f2] hover:text-[#2e775b]'}`}>
                                        <Bookmark size={16} fill={isSaved ? 'currentColor' : 'none'} /><span className="sr-only">{isSaved ? 'Saved' : 'Save'}</span>
                                    </button>
                                </article>
                            )
                        })}
                    </div>
                ) : (
                    <div className="flex min-h-[315px] flex-col items-center justify-center px-5 text-center">
                        <span className="grid size-[43px] place-items-center rounded-full bg-[#edf3ee] text-[#60806e]"><BriefcaseBusiness size={22} /></span>
                        <h2 className="mt-[13px] text-sm font-semibold text-[#35413b]">{active === 0 ? 'No jobs saved yet' : 'No jobs found'}</h2>
                        <p className="mt-1.5 max-w-[310px] text-[11px] leading-[1.6] text-[#87918b]">{active === 0 ? 'Browse listings and save the opportunities you want to revisit.' : 'There are no listings available right now.'}</p>
                        {active === 0 && <button type="button" onClick={() => setActive(1)} className="mt-[14px] inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#347456] hover:text-[#214f3a]">Find jobs <ArrowRight size={15} /></button>}
                        {active === 1 && <Link className="mt-[14px] inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#347456] hover:text-[#214f3a]" to="/dashboard/create">Prepare your resume <ArrowRight size={15} /></Link>}
                    </div>
                )}
            </section>
        </div>
    )
}

export default Jobs