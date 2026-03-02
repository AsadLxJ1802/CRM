import { useCookies } from "react-cookie"
import DashboardRouter from "./router/Dashboard"
import AuthRouter from "./router/AuthRouter"


function App() {

    const [cookies] = useCookies(['token'])
    return cookies.token ? <DashboardRouter/> : <AuthRouter/>
    
  
}



export default App
