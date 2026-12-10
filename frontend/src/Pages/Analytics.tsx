import { ChevronLeft, Ellipsis } from "lucide-react";

function Analytics(){
    return(
        <div className="mx-auto max-w-[1120px] animate-[page-in_340ms_ease_both]">
            <div className="flex justify-between items-center">
                <button className="flex items-center justify-center p-2 rounded-full bg-white">< ChevronLeft/></button>
                <p className="font-lexend font-bold text-2xl">Analytics</p>
                <button className="flex items-center justify-center p-2 rounded-full bg-white">< Ellipsis/></button>

            </div>
        </div>
    )
}
export default Analytics;