import Total from "./Total";

const Models = () => {
 
  const details = [
    {title: "Most Liked", value: "23477",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      color: "bg-red-300",
      footer: "0 Last 30 days users"},
    {title: "Most Regenrated", value: " 473",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      color: "bg-blue-400",
      footer: "0 Last 30 days users"},
    {title: "Chronos Delta", value: "12934",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      color :" bg-slate-400",
      footer: "0 Last 30 days users"},
    {title: "Chronos Beta", value: "4982",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
       color :"bg-indigo-400",
      footer: "0 Last 30 days users"},
    {title: "Chronos Alpha", value: "2345",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      color : "bg-yellow-600",
      footer: "0 Last 30 days users"}
  ];
  const data = [
    { id: 1, name: "ABC", email: "abc@gmail.com", 
      phone: "9875643722", action: "", country: "India" },
    { id: 2, name: "BCD", email: "bcd@gmail.com", 
      phone: "9836483838", action: "", country: "India" },
    { id: 3, name: "CDE", email: "cde@gmail.com", 
      phone: "0439384383", action: "", country: "India" },
  ];

  return (
    <div className="ml-14 p-5 bg-gray-100 min-h-175 max-h-max">
      <div className="border p-5 border-gray-200 bg-white rounded-2xl h-full">
        <h1 className=" text-2xl gap-2 flex">
          Models </h1>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5 mt-5">
          {details.map((detail) => (
        <Total detail = {detail} />
          ))}
        </div>
          <div className="w-full h-auto mt-5 border border-gray-200 rounded-xl overflow-hidden ">
            <table className="w-full">
              <thead>
                <tr className="bg-gray-100 h-10 text-left">
                  <th className="text-center ">ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>Phone</th>
                  <th>Country</th>
                  <th>Action</th>
                </tr>
              </thead>
              
              <tbody>
                {data.map((item) => (
                  <tr key={item.id} className="h-8 text-sm border-t border-t-gray-200">

                    <td className="text-center">{item.id}</td>
                    <td>{item.name}</td>
                    <td>{item.email}</td>
                    <td>{item.phone}</td>
                    <td>{item.country}</td>
                    <td>{item.action}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        
      </div>
    </div>
  )

}
export default Models;