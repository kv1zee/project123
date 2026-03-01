import React from "react";

function UserRow({ name, age, city, young }) {
  return (
    <tr style={{ backgroundColor: young ? "#d4f7d4" : "white" }}>
      <td>{name}</td>
      <td>{age}</td>
      <td>{city}</td>
    </tr>
  );
}

export default UserRow;