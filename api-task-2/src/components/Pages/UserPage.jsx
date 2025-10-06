import React from "react";

function UserCard({ user }) {
  return (
    <div className="p-4 border rounded-2xl shadow-md bg-[#254D70] hover:shadow-lg transition">
      <h3 className="text-lg font-semibold text-[#FCECDD]">{user.name}</h3>
      <p className="text-sm text-[#FCECDD]">{user.email}</p>
    </div>
  );
}

export default UserCard;
