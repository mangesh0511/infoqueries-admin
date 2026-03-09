

const LoginPage = () => {

  return (

    <div className="min-h-screen flex items-center justify-center gap-5 p-6">
      <div className="flex">
        <h1 className="font-bold text-4xl"> Info</h1>
        <h1 className="font-bold text-4xl text-blue-600"> Queries</h1>
      </div>
      <div>
        <div className="flex items-center justify-center gap-5 mb-10">
          <img className="size-15" src="https://media.licdn.com/dms/image/v2/D4D0BAQHzJ-vGLTbTlQ/company-logo_200_200/B4DZYeMVZ9HsAI-/0/1744263272682/enso_webworks_private_limited_logo?e=2147483647&v=beta&t=2AobbIdiVG8lGOAmknRCRtZ1Gkpu-sx_ywHFlwlPFxY" alt="logo" />
          <h2 className="text-3xl font-extralight"> ENSO WEBWORKS</h2>
        </div>
        <div className="bg-white p-10 rounded-2xl shadow-xl  w-120 border border-gray-100">
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-600">Welcome Back!</h1>
          </div>

          <form className="space-y-5">
            <div>
              <label className="text-xs font-semibold text-gray-400 mb-1">
                EMAIL ADDRESS
              </label>
              <input className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg "
                type="email" name="email" placeholder="Enter your email" />
            </div>

            <div>
              <div className="flex justify-between mb-1">
                <label className="text-xs font-semibold text-gray-400">
                  PASSWORD
                </label>
              </div>
              <input className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg"
                type="password" name="password" placeholder="••••••••" />
            </div>

            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold ">
              Sign In
            </button>
          </form>
        </div></div>

    </div>
  );
};

export default LoginPage;