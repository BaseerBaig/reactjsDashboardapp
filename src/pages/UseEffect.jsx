import React, { useState, useEffect } from 'react';

function UseEffect() {
  const [count, setCount] = useState(0);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/users')
      .then((response) => response.json())
      .then((data) => setUsers(data));
  }, []);

  return (
    <div>
      <h1>Hello World</h1>

      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>Submit</button>

      {users.map((user) => (
        <div key={user.id}>
          <h3>{user.name}</h3>
          <h3>{user.address.zipcode}</h3>
        </div>
      ))}
    </div>
  );
}

export default UseEffect;
