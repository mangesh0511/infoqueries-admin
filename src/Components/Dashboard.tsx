import PopMod from "./Popmod";
import Total from "./Total";

const Dashboard = () => {
  const details = [
    {
      title: "Total Users",
      value: "23477",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      color: "bg-red-300",
      footer: "0 Last 30 days users",
    },
    {
      title: "Guest Users",
      value: "12934",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      color: "bg-blue-400",
      footer: "0 Last 30 days users",
    },
    {
      title: "Premium Users",
      value: "4982",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      color :" bg-slate-400",
      footer: "0 Last 30 days users",
    },
    {
      title: "Active Users",
      value: "2345",
      icon: "https://www.pngall.com/wp-content/uploads/17/User-Icon-Circle-Profile-Symbol-Design-PNG.png",
      color :"bg-indigo-400",
      footer: "0 Last 30 days users",
    },
    {
      title: "Token Consumed",
      value: "3238",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      color : "bg-yellow-600",
      footer: "0 Last 30 days users",
    }
  ];

  return (
    <div className="ml-14 p-5 bg-gray-100">

      <h1 className="text-2xl mb-5">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 2xl:grid-cols-5 gap-5  bg-white p-2.5 rounded-lg">
        {details.map((detail) => (
         <Total detail={detail}/>
        ))}
      </div>
      <div className="mt-4 grid grid-cols-7 gap-4">
        <div className="h-55 col-span-4 rounded-xl bg-white p-4 border-2 border-gray-200">
          <h2 className="font-bold">Chat Usage</h2>
        </div>
        <div className="h-55 col-span-3 rounded-xl bg-white p-4 border-2 border-gray-200">
          <h2 className="font-bold">Popular Models
            <PopMod />
          </h2>
        </div>
        <div className="h-55 col-span-2 rounded-xl bg-white p-4 border-2 border-gray-200">
          <h1 className="font-bold">AI Models</h1>
          </div>
        <div className="h-55 col-span-3 rounded-xl bg-white p-4 border-2 border-gray-200">
          <h1 className="font-bold">Most Active Users</h1>
          </div>
        <div className="h-55 col-span-2 rounded-xl bg-white p-4 border-2 border-gray-200">
          <h1 className="font-bold">Concurrent Users</h1>
          </div>
      </div>
    </div>
  );
};

export default Dashboard;

