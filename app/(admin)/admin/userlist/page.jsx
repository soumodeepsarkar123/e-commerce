// import Image from "next/image";
import React from "react";

const getUsers = async () => {
  const res = await fetch("https://api.escuelajs.co/api/v1/users", {
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Failed to fetch users");
  }

  return res.json();
};

const page = async () => {
  const users = await getUsers();
  return (
    <div>
      <div className="max-w-7xl mx-auto px-6 py-10">
        <h1 className="text-3xl text-center text-shadow-amber-500 text-blue-600 font-bold mb-8">
          Users
        </h1>
        <p className="text-lg text-blue-300  text-center mb-8">
          This is the users page for the admin panel.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {users.map((user) => (
            <div
              key={user.id}
              className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition"
            >
              <img
                src={user.avatar}
                alt={user.name}
                width={96}
                height={96}
                className="w-24 h-24 rounded-full mx-auto object-cover"
              />

              <h2 className="text-xl font-semibold text-center mt-4">
                {user.name}
              </h2>

              <p className="text-gray-600 text-center">{user.email}</p>

              <div className="mt-4 flex justify-center">
                <span className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm">
                  {user.role}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default page;
