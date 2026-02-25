import Details from "./details";

const User = () => {
    return (
        <div className="ml-14 p-5 bg-gray-100">
        <div className="border-2 p-5 border-gray-200 bg-white rounded-2xl">
            <h1 className=" text-2xl flex">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-6">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M12 3c2.755 0 5.455.232 8.083.678.533.09.917.556.917 1.096v1.044a2.25 2.25 0 0 1-.659 1.591l-5.432 5.432a2.25 2.25 0 0 0-.659 1.591v2.927a2.25 2.25 0 0 1-1.244 2.013L9.75 21v-6.568a2.25 2.25 0 0 0-.659-1.591L3.659 7.409A2.25 2.25 0 0 1 3 5.818V4.774c0-.54.384-1.006.917-1.096A48.32 48.32 0 0 1 12 3Z" />
                </svg> User
            </h1>
            <p className="mb-5 text-gray-400 text-sm">
                Showing 1 of 10 of 10 results
            </p>
            <input className="border-2 border-gray-200 text-sm p-1 pl-3 rounded-lg w-full"
                type="text" placeholder="Search by ID, name, email or phone...." />
            <div className="flex gap-2 mt-4">
                  <select className="w-40 text-sm text-gray-600 border-2 border-gray-200 rounded-lg p-1" name="id" id="id">
                    <option value="">All ID</option>
                    <option value=" "></option>
                    </select>
                <select className="w-40 text-sm text-gray-600 border-2 border-gray-200 rounded-lg p-1" name="names" id="names">
                    <option value="">All Names</option>
                    <option value=" "></option>
                </select>
                <select className="w-40 text-sm text-gray-600 border-2 border-gray-200 rounded-lg p-1" name="email" id="email">
                    <option value="">All Email</option>
                    <option value=" "></option>
                </select>
                <select className="w-40 text-sm text-gray-600 border-2 border-gray-200 rounded-lg p-1" name="phone" id="phone">
                    <option value="">All Phone</option>
                    <option value=" "></option>
                </select>
                <select className="w-40 text-sm text-gray-600 border-2 border-gray-200 rounded-lg p-1" name="rows" id="rows">
                    <option value="10">10 rows</option>
                    <option value="20">20 rows</option>
                    <option value="30">30 rows</option>
                    <option value="40">40 rows</option>
                    <option value="50">50 rows</option>
                </select></div>
                <Details/>
        </div>
        </div>
    )
}
export default User;

