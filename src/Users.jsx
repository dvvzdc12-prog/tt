import { useEffect, useState } from "react"


function Users() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/posts")
      .then(res => res.json())
      .then(data => setUsers(data))
  }, [])

  return (
    <div>
      <h2>users</h2>

      {users.map(user => (
        <div key={user.id}>
          <h3>{user.title}</h3>
          <p>{user.body}</p>
        </div>
      ))}
    </div>
  )
}



export default Users


