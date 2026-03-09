
export const Total = ({detail}: { detail: any }) => {
    return (
        <div className="w-65 bg-white p-5 rounded-lg border-2 border-gray-200">

            <div className="flex justify-between">
                <div>
                    <p className="text-sm">{detail.title}</p>
                    <p className="text-xl font-semibold mb-2">{detail.value}</p>
                </div>
                <div className={`${detail.color} p-1 size-9 rounded-full flex items-center justify-center`}>
                    <img
                        className="size-6 object-contain"
                        src={detail.icon}
                        alt={detail.title} />
                </div>
            </div>
            <div className="flex gap-1 text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                </svg>
                <p className="text-xs">{detail.footer}</p>
            </div>
        </div>
    )
}
export default Total