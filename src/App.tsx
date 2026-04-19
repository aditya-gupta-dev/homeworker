import { FirebaseAuthProvider } from "../firebase/auth-context";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { AppRoutes } from "./Routes";

export function App() {
  return (
    <BrowserRouter>
      <FirebaseAuthProvider>
        <AppRoutes />
      </FirebaseAuthProvider>
    </BrowserRouter>
  );
}

export default App;
