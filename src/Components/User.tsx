// import { useEffect, useState } from "react";
// import { getUserDataApi } from "../api/userdata";

const User = () => {
    // const [userData, setUserData] = useState([]);
    // useEffect (()=>{
    //     const getUserData = async () =>{
    //         const res = await getUserDataApi();
    //         setUserData(res);
    //         console.log(res)
    //     }
    //     getUserData();
    // }, []);
    const data = [
        { id: 1, name: "ABC", username: "abc@gmail.com", email: "abc@gmail.com", phone: "9875643722", country: "India", status: "", },
        { id: 2, name: "BCD", username: "bcd@gmail.com", email: "bcd@gmail.com", phone: "9836483838", country: "India", status: "", },
        { id: 3, name: "CDE", username: "cde@gmail.com", email: "cde@gmail.com", phone: "0439384383", country: "India", status: "", },
    ];

    return (
        <div className="ml-14 p-5 bg-gray-100 min-h-175 max-h-max">
            <div className="border p-5 border-gray-200 bg-white rounded-2xl">
                <h1 className=" text-2xl gap-2 flex">
                    User
                </h1>
                <p className="mb-5 text-gray-400 text-sm">
                    Showing 1 of 10 of 10 results
                </p>
                <input className="border border-gray-200 text-sm p-1 pl-3 rounded-lg w-full"
                    type="text" placeholder="Search by ID, name, email or phone...." />
                <div className="grid sm:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-7 gap-2 mt-4">
                    <select className=" text-sm text-gray-600 border border-gray-200 rounded-lg p-1" name="id" id="id-filter">
                        <option value="">All ID</option>
                        <option value=" "></option>
                    </select>
                    <select className="text-sm text-gray-600 border border-gray-200 rounded-lg p-1" name="names" id="names-filter">
                        <option value="">All Names</option>
                        <option value=" "></option>
                    </select>
                    <select className=" text-sm text-gray-600 border border-gray-200 rounded-lg p-1" name="country" id="username-filter">
                        <option value="">All Username</option>
                        <option value=" "></option>
                    </select>
                    <select className="text-sm text-gray-600 border border-gray-200 rounded-lg p-1" name="email" id="email-filter">
                        <option value="">All Email</option>
                        <option value=" "></option>
                    </select>
                    <select className="text-sm text-gray-600 border border-gray-200 rounded-lg p-1" name="phone" id="phone-filter">
                        <option value="">All Phone</option>
                        <option value=" "></option>
                    </select>
                    <select className="text-sm text-gray-600 border border-gray-200 rounded-lg p-1" name="country" id="country-filter">
                        <option value="">All Countries</option>
                        <option value=" "></option>
                    </select>
                    {/* <select className="text-sm text-gray-600 border-2 border-gray-200 rounded-lg p-1" name="country" id="country-filter">
                        <option value="">All Countries</option>
                        <option value=" "></option>
                    </select> */}
                    <select className="text-sm text-gray-600 border border-gray-200 rounded-lg p-1" name="rows" id="rows-per-page">
                        <option value="10">10 rows</option>
                        <option value="20">20 rows</option>
                        <option value="30">30 rows</option>
                        <option value="40">40 rows</option>
                        <option value="50">50 rows</option>
                    </select></div>
                <div className="mt-5 border border-gray-200 rounded-xl overflow-hidden">
                    <table className="w-full">
                        <thead>
                            <tr className="bg-gray-100 h-10 text-left">
                                <th className="text-center">ID</th>
                                <th>Name</th>
                                <th>Username</th>
                                <th>Email</th>
                                <th>Phone</th>
                                <th>Country</th>
                                <th>Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map((item) => (
                                <tr key={item.id} className="h-8 text-sm border-t border-t-gray-200">
                                    <td className="text-center">{item.id}</td>
                                    <td>{item.name}</td>
                                    <td>{item.username}</td>
                                    <td>{item.email}</td>
                                    <td>{item.phone}</td>
                                    <td>{item.country}</td>
                                    <td>{item.status}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    )
}
export default User;

