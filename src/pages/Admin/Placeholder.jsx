import React from "react";

const Placeholder = ({ title }) => {
  return (
    <div className="p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold">{title}</h2>
      <p className="mt-4 text-gray-600">This page is under construction.</p>
    </div>
  );
};

export default Placeholder;
