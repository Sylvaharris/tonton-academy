import React from "react";
import Navbar from "./components/Navbar";
import RegisterForm from "./components/RegisterForm";

const page = () => {
  return (
    <main className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <RegisterForm />
    </main>
  );
};

export default page;
