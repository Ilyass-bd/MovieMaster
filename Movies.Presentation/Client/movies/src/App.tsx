
import './App.css'
import MovieTable from "./Components/movies/MovieTable.tsx";
import {Outlet, useLocation} from "react-router-dom";
import {Container} from "semantic-ui-react";
import {useEffect} from "react";
import {setupErrorHandlingInterceptor} from "./interceptors/AxiosInterceptor.ts";

function App() {
  const location = useLocation();

  useEffect(() => {
    setupErrorHandlingInterceptor()
  }, []);

  return (
    <>
        {location.pathname === '/' ? <MovieTable /> : (
            <Container className="container-style">
                <Outlet />
            </Container>
        )}
    </>
  )
}

export default App
