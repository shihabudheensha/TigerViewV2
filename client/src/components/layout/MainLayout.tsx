import Sidebar from "./Sidebar";
import TopBar from "./TopBar";
import { Outlet } from "react-router-dom";
const MainLayout = () => {
  return (
    <div className="tv-app">
      <Sidebar />
      <div className="tv-main">
        <TopBar />
        <div className="tv-content">
            <main>
              <Outlet />
            </main>
        </div>
      </div>
    </div>
  );
};

export default MainLayout;