
const Card = () => {
  const details = [
    {
      title: "Total Users",
      value: "23477",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    },
    {
      title: "Free Users",
      value: "12934",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    },
    {
      title: "Premium Users",
      value: "4982",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    },
    {
      title: "Premium lite Users",
      value: "23477",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    },
    {
      title: "Active Users",
      value: "23477",
      icon: "https://static.thenounproject.com/png/2401645-200.png",
      footer: "0 Last 30 days users",
    }
  ];

  return (
    <div className="ml-14 p-5 bg-gray-100">
      <h1 className="text-2xl mb-5">Dashboard</h1>
      
      <div className="flex gap-5">
        {details.map((detail, index) => (
          <div key={index} className="w-65 bg-white p-5 rounded-xl border-2 border-gray-200">
        
            <div className="flex justify-between">
              <div>
                <p className="text-sm">{detail.title}</p>
                <p className="text-xl font-semibold mb-2">{detail.value}</p>
              </div>
              <img 
                className="size-8 text-white rounded-2xl bg-cyan-500 p-1.5" 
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
      <div className="mt-5 grid grid-cols-2 gap-5">
                <div className="h-50 rounded-xl bg-white p-4 border-2 border-gray-200">chat usage</div>
                <div className="h-50 rounded-xl bg-white p-4 border-2 border-gray-200">popular models</div>
                <div className="h-65 col-span-2 rounded-xl bg-white p-4 border-2 border-gray-200">most active users</div>
            </div>
    </div>
  );
};

export default Card;
 
