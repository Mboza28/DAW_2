import { useContext } from "react";
import { userContext } from "../contexts/UserContext";

function UserButton() {

    const user = useContext(userContext);

  return (
    <div>
        <button>Hola, {user.name}</button>
    </div>
  )
}

export default UserButton