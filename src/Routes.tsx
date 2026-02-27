import { BrowserRouter, Route, Routes} from "react-router-dom";
import App from "./App";
import Nav from "./Components/Nav";
import SideBar from "./Components/SideBar";
import User from "./Components/User";
import Feedback from "./Components/Feedback";
import Dashboard from "./Components/Dashboard";
import Models from "./Components/Models";
import Conversation from "./Components/Conversation";

function AppRoutes (){
    return(
        <BrowserRouter>
        <SideBar />
        <Nav/>
        <Routes>
            <Route index element={<App />} />
            <Route path="/dashboard" element={<Dashboard/>}/>
            <Route path="/user" element={<User/>}/>
            <Route path="/conversation" element={<Conversation/>}/>
            <Route path="/models" element={<Models/>}/>
            <Route path="/feedback" element={<Feedback/>}/>
        </Routes>
        </BrowserRouter>
    )

}
export default AppRoutes;