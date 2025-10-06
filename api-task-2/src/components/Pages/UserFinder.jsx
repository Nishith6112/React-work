import React, { useEffect, useState } from "react";
import UserList from "./UserList";

function UserFinder() {
    const [users, setUsers] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {
        fetch("https://jsonplaceholder.typicode.com/users")
            .then((response) => response.json())
            .then((data) => setUsers(data))
            .catch((error) => console.error("Error fetching users:", error));
    }, []);

    console.log("users", users)

    const filteredUsers = users.filter((user) =>
        user.name.toLowerCase().includes(search.toLowerCase()) ||
        user.username.toLowerCase().includes(search.toLowerCase()) ||
        user.email.toLowerCase().includes(search.toLowerCase()) ||
        user.address.city.toLowerCase().includes(search.toLowerCase())
    );

    return (
        <div className="p-6 max-w-4xl mx-auto font-sans">
            <h1 className="text-3xl font-bold text-center text-[#A94A4A] mb-6">
                User Finder
            </h1>

            <input
                type="text"
                placeholder="Search user by name..."
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                className="w-full p-3 border rounded-xl shadow-sm text-white bg-[#034C53] focus:ring-2" />

            <UserList users={filteredUsers} />
        </div>
    );
}

export default UserFinder;
                                                                   



                                                                                                                                                                