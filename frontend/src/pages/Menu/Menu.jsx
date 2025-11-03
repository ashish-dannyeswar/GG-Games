import { useNavigate } from "react-router";
import "../Menu/Menu.css";

export default function Menu () {
    const navigate = useNavigate();

    return (
        <div className="menu-container">
            <h1>Welcome!</h1>
            <p>Select which game you would like to play:</p>
            <div className="button-group">
                <button onClick={() => navigate("/wheel")}>🎡 Wheel Game 🎡</button>
                <button onClick={() => navigate("/hanoi")}>🗼 Tower of Hanoi 🗼</button>
            </div>
        </div>
    )
}