import React from "react";
function User({ name, email, address }) {
  const { street, suite, city, zipcode } = address;

  return (
    <div className="border p-4 rounded w-72 shadow bg-white">
      <h2 className="text-lg font-bold mb-1">{name}</h2>
      <p><strong>Email:</strong> {email}</p>
      <div className="text-sm mt-2">
        <p><strong>Address:</strong></p>
        <ul className="ml-5 list-disc">
          <li>Street: {street}</li>
          <li>Suite: {suite}</li>
          <li>City: {city}</li>
          <li>Zipcode: {zipcode}</li>
        </ul>
      </div>
    </div>
  );
}

export default User;
