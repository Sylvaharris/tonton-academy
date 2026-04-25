import React from "react";
import { FaUserGraduate } from "react-icons/fa";

const UserCard = ({ user }) => {
  return (
    <div className="bg-slate-900 border border-slate-700 rounded-2xl p-5 shadow-lg">
      <div className="flex items-center gap-3 mb-4">
        <FaUserGraduate className="text-sky-400 text-xl" />
        <h2 className="font-bold text-lg">Student Info</h2>
      </div>

      <div className="space-y-2 text-sm sm:text-base text-slate-300">
        <p>
          <span className="font-semibold text-white">Name:</span> {user.name}
        </p>
        <p>
          <span className="font-semibold text-white">Email:</span> {user.email}
        </p>
        <p>
          <span className="font-semibold text-white">Course:</span>{" "}
          {user.course}
        </p>
      </div>
    </div>
  );
};

export default UserCard;
