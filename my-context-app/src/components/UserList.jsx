import { useContext } from "react";
import { AppContext } from "../context/AppContext";


export default function UserList(){
    const users = useContext(AppContext)

    return(
        <div>
            <h2>Список користувачів:</h2>

            {users.map((user,index)=>(
                <p key={index}>{user}</p>
            )
            )}
        </div>
    )
}