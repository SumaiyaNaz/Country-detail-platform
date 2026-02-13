import { createBrowserRouter, RouterProvider, Outlet } from "react-router-dom";
import { useState, useEffect } from "react";
import Navbar from "../Components/Navbar";
import Home from "../Pages/Home";
import Detail from "../Pages/Detail";
import Error from "../Pages/Error";

// Yeh wrapper component data fetch karega aur context pass karega
const AppLayout = () => {
  const [countries, setCountries] = useState([]);
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("All");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch(
      "https://restcountries.com/v3.1/all?fields=name,flags,region,cca3,population",
    )
      .then((res) => res.json())
      .then((data) => {
        setCountries(data);
        setLoading(false);
      })
      .catch(() => setLoading(false));
  }, []);

  // useOutletContext ke zariye data niche bhej rahe hain
  return (
    <Navbar countries={countries} setSearch={setSearch} setRegion={setRegion}>
      <Outlet context={{ countries, search, region, loading }} />
    </Navbar>
  );
};

const router = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <Error />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/country/:name", element: <Detail /> },
    ],
  },
]);

const Routing = () => {
  return <RouterProvider router={router} />;
};

export default Routing;