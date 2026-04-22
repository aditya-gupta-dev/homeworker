
import { Route, Routes } from "react-router-dom";
import { Home } from "./routes/home-route";
import { NotFoundRoute } from "./routes/not-found-route";
import { SignedIn } from "firebase/components";
import { Dashboard } from "./routes/dashboard-route";


export function AppRoutes() {
    return (
        <Routes>
            <Route path="/" element={<Home />}></Route>
            <SignedIn>
                <Route path="/" element={<Dashboard />}></Route>
            </SignedIn>
            <Route path="*" element={<NotFoundRoute />}></Route>
        </Routes>
    );
}
