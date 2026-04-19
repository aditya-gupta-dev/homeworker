
import { Route, Routes } from "react-router-dom";
import { Home } from "./routes/home-route";
import { NotFoundRoute } from "./routes/not-found-route";


export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />}></Route>
            <Route path="*" element={<NotFoundRoute />}></Route>
        </Routes>
    );
}
