import { useState } from 'react'

import './App.css'

function App() {
  // const [count, setCount] = useState(0)

 const [members, setMembers] = useState([
    { id: 1, name: "Angel", role: "Dev" },
    { id: 2, name: "Roy", role: "Dev" },
    { id: 3, name: "Rojan", role: "tambay" },
  ]);
 const [name, setName] = useState('');
  const [role, setRole] = useState('');

  const addMember = () => {
    setMembers([...members, { 
      id: members.length + 1, 
      name, 
      role }]);
    setName('');
    setRole('');
  }
const removeMember = (id: number) => {
    setMembers(members.filter(member => member.id !== id));
  }





  return (
    <>
      
      <h1>Team Dashboard</h1>
      <p className="read-the-docs">
      ng mga bading
      </p>
      
      <input
        type="text"
        placeholder='Enter member name'
        onChange={(e) => setName(e.target.value)}
      />
      <input
        type="text"
        placeholder='Enter role'
        onChange={(e) => setRole(e.target.value)}
      />
      <div className="add-member">
        <button onClick={addMember}>
          Add Member
        </button>
      </div>
      <div className="members-list">
        <h2>Team Members</h2>
        <table border={1} cellPadding="8" style={{ marginTop: "10px" }}>
          <thead>
            <tr>
              <th>Name</th>
              <th>Role</th>
            </tr>
          </thead>
          <tbody>
            {members.map((member) => (
              <tr key={member.id}>
                <td>{member.name}</td>
                <td><button onClick={() => removeMember(member.id)}>Remove</button>
                </td>
                <td>{member.role}</td>
                
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      
      
      


      
    </>
  )
}

export default App
