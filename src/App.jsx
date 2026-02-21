import { createBrowserRouter, RouterProvider, Outlet } from 'react-router-dom';
import Navbar from './components/Navbar';
import Dashboard from './pages/Dashboard';
import AddDay from './pages/AddDay';
import DayDetail from './pages/DayDetail';
import Stats from './pages/Stats';
import './App.css';

const Layout = () => {
  return (
    <div className="app-container">
      <Navbar />
      <main className="container">
        <Outlet />
      </main>
    </div>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />, 
    children: [
      {
        path: "/",
        element: <Dashboard />,
      },
      {
        path: "/add",
        element: <AddDay />,
      },
      {
        path: "/day/:id",
        element: <DayDetail />,
      },
      {
        path: "/stats",
        element: <Stats />,
      },
    ],
  },
]);

function App() {
  return <RouterProvider router={router} />;
}

export default App;