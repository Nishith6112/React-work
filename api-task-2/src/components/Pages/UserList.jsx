import React from "react";
import UserCard from "./UserPage";

function UserList({ users }) {
  if (users.length === 0) {
    return <p className="text-red-500 mt-4">⚠️ No users found...</p>;
  }

  return (
   <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mt-6">
  {users.map((user) => (
    <div key={user.id} className="p-4 border rounded-lg shadow">
      <UserCard user={user} />
      <h2 className="text-xl font-bold text-[#034C53]">{user.name}</h2>
      <p className="text-gray-700">
        <span className="font-semibold">Username:</span> {user.username}
      </p>
      <p className="text-gray-700">
        <span className="font-semibold">Address:</span>{" "}
        {user.address.street}, {user.address.city}
      </p>
    </div>
  ))}
</div>

  );
}

export default UserList;
