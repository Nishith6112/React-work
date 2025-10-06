import React, { useContext } from "react";
import { UserContext } from "./UserContext"; 

function UserList() {
  const { users } = useContext(UserContext);

  
  return (
    <div>
      <h2>User List</h2>
      <ul>
        {users.map((user) => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>
    </div>
  ); 
}

export default UserList;
 










