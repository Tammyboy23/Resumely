import DashboardLayout from "./layout/DashboardLayout";
import Home from "./Pages/Home"
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import Jobs from "./Pages/Jobs";
import Create from "./Pages/Create";
import Profile from "./Pages/Profile";
import Analytics from "./Pages/Analytics";

function App(){
  return(
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/dashboard" replace />} />
        <Route path="/dashboard" element={<DashboardLayout />}>
          <Route index element={<Home />} />
          <Route path="jobs" element={<Jobs />} />
          <Route path="create" element={<Create />} />
          <Route path="profile" element={< Profile/>}/>
          <Route path="analytics" element={< Analytics/>}/>
        </Route>
        <Route path="*" element={<Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}
export default App