import React from "react";
import UserRow from "./UserRow";

function UserTable({ users, formatAge }) {
  if (!users || users.length === 0) {
    return <p>Пользователи отсутствуют</p>;
  }

  return (
    <table border="1" cellPadding="8">
      <thead>
        <tr>
          <th>Имя</th>
          <th>Возраст</th>
          <th>Город</th>
        </tr>
      </thead>
      <tbody>
        {users.map((user) => (
          <UserRow
            key={user.id}
            name={user.name}
            age={formatAge(user.age)}
            city={user.city}
            young={user.age < 25}
          />
        ))}
      </tbody>
    </table>
  );
}

export default UserTable;