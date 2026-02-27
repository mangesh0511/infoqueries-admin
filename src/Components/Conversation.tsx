
export const Conversation = () => {
  const data = [
    {
      id: 1, name: "ABC", email: "abc@gmail.com",
      url: "", action: "", country: "India"
    },
    {
      id: 2, name: "BCD", email: "bcd@gmail.com",
      url: "", action: "", country: "India"
    },
    {
      id: 3, name: "CDE", email: "cde@gmail.com",
      url: "", action: "", country: "India"
    },
  ];
  return (
    <div className="ml-14 p-5 bg-gray-100">
      <div className="border-2 p-5 border-gray-200 bg-white rounded-2xl">
        <h1 className=" text-2xl gap-2 flex">
          Conversation</h1>
        <div className="w-full h-auto mt-5 border border-gray-200 rounded-xl overflow-hidden ">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100 h-10 text-left">
                <th className="text-center ">ID</th>
                <th>Name</th>
                <th>Email</th>
                <th>Url</th>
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
                  <td>{item.url}</td>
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
export default Conversation;