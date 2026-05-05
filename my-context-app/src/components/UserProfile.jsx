import { useContext } from "react";
import { AppContext } from "../context/AppContext";


export default function UserProfile() {
    const users = useContext(AppContext);

    return(
        <div>
            <h2>Перший користувач:</h2>
            <p>{users[0]}</p>
        </div>
    )
}