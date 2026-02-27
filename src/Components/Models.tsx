

const Models = () => {
  const details = [
    {
      title: "Most Liked", value: "23477",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    },
    {
      title: "Most Regenrated", value: " 473",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    },
    {
      title: "Chronos Delta", value: "12934",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    },
    {
      title: "Chronos Beta", value: "4982",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    },
    {
      title: "Chronos Alpha", value: "2345",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    }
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
          {details.map((detail, index) => (
            <div key={index} className="w-65 bg-white p-5 rounded-xl border border-gray-200">

              <div className="flex justify-between">
                <div>
                  <p className="text-sm">{detail.title}</p>
                  <p className="text-xl font-semibold mb-2">{detail.value}</p>
                </div>
                <img
                  className="size-8 text-white rounded-2xl bg-cyan-500 p-1.5 "
                  src={detail.icon}
                  alt={detail.title}
                />
              </div>
              <div className="flex gap-1 text-gray-500">
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="size-4">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3.75 6A2.25 2.25 0 0 1 6 3.75h2.25A2.25 2.25 0 0 1 10.5 6v2.25a2.25 2.25 0 0 1-2.25 2.25H6a2.25 2.25 0 0 1-2.25-2.25V6ZM3.75 15.75A2.25 2.25 0 0 1 6 13.5h2.25a2.25 2.25 0 0 1 2.25 2.25V18a2.25 2.25 0 0 1-2.25 2.25H6A2.25 2.25 0 0 1 3.75 18v-2.25ZM13.5 6a2.25 2.25 0 0 1 2.25-2.25H18A2.25 2.25 0 0 1 20.25 6v2.25A2.25 2.25 0 0 1 18 10.5h-2.25a2.25 2.25 0 0 1-2.25-2.25V6ZM13.5 15.75a2.25 2.25 0 0 1 2.25-2.25H18a2.25 2.25 0 0 1 2.25 2.25V18A2.25 2.25 0 0 1 18 20.25h-2.25A2.25 2.25 0 0 1 13.5 18v-2.25Z" />
                </svg>
                <p className="text-xs">{detail.footer}</p>
              </div>
            </div>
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