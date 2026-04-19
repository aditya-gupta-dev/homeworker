import { Link } from "react-router-dom";

export function Home() {
    return (
        <div>
            This is home page
            <Link to={"/oaksd"}>Click</Link>
        </div>
    )
} 