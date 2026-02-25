import { BrowserRouter, Route, Routes} from "react-router-dom";
import App from "./App";
import Nav from "./Components/Nav";
import SideBar from "./Components/SideBar";
import User from "./Components/User";

function AppRoutes (){
    return(
        <BrowserRouter>
        <SideBar />
        <Nav/>
        <Routes>
            <Route index element={<App />} />
            <Route path="All" element={<User />} />
        </Routes>
        </BrowserRouter>
    )

}
export default AppRoutes;