import { useState } from 'react'

import './App.css'

function App() {


 const [members, setMembers] = useState([
    { id: 1, name: "Angel", role: "Dev" },
    { id: 2, name: "Roy", role: "Dev" },
    { id: 3, name: "Rojan", role: "tambay" },
  ]);
 const [name, setName] = useState('');
  const [role, setRole] = useState('');
  const [darkMode, setDarkMode] = useState('');
  const [editId, setEditId] = useState<number | null>(null);
  const [editName, setEditName] = useState('');
  const [editRole, setEditRole] = useState('');
  const startEdit = (member: { id: number; name: string; role: string }) => {
    setEditId(member.id);
    setEditName(member.name);
    setEditRole(member.role);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditName('');
    setEditRole('');
  };

  const saveEdit = () => {
    setMembers(members.map(m => m.id === editId ? { ...m, name: editName, role: editRole } : m));
    cancelEdit();
  };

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
    <div className={`${darkMode} bg-gray-100 container p-5 h-screen`}>
      
      <header className="bg-white shadow px-6 py-4">
  <div className="flex justify-between gap-3">
    <div className='flex flex-row'>
        <img src='/img/logokuno.1.png'  alt="logo" className="h-15 w-auto  " />

      <h1 className="text-2xl font-bold text-gray-800">
        Team Management Dashboard
      </h1>
    </div>
    <div>
      <button 
        onClick={() => setDarkMode((prev) => prev === '' ? 'dark' : '')}
        className="bg-white text-black dark:bg-black dark:text-white  px-4 py-3 rounded  border border-black dark:border-white ml-4 "
      >
        {darkMode === '' ? (
  <img
    src="/img/moon.png"
    alt=""
    className="h-5 w-5 inline-block"
  />
) : (
  <img
    src="/img/sun.png"
    alt=""
    className="h-5 w-5 inline-block"
  />
)}
      </button>
    </div>
  </div>

  <p className="read-the-docs italic mt-2">
    “With Master Laurence, SWR Stands on Trust and Reliability.”
  </p>
</header>
      

     
      
      <div className="flex gap-2 mb-4 w-2/3 mt-4">
        <input      
          type="text"
          placeholder='Enter member name'
          value = {name}
          onChange={(e) => setName(e.target.value)}
          className= "border p-2 rounded w-full" 
        />
        <input
                type="text"
                placeholder="Role"
                value={role}
                onChange={(e) => setRole(e.target.value)}
                className="border p-2 rounded w-full"
              />
        <div className="add-member">
          <button
                onClick={addMember}
                className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600"
              > Add </button>
        </div>
      </div>
     

      <div className="members-list" > 
        
        <h2 className="font-bold">Team Member Dashboard</h2> 
        <div className="box-border size-250 border-4 p-5 overflow-auto max-h-64 ...">
           <table className="w-full border-collapse border">
            <thead className="bg-gray-200 ">
              <tr>
                <th className="border p-2 text-left" >Name</th>
                <th className="border p-2 text-left">Role</th>
                <th className="border p-2 text-center">Action</th>
              </tr>
            </thead>

            <tbody >
              {members.map(member => (
                <tr key={member.id} className="hover:bg-gray-50">
                  {editId === member.id ? (
                    <>
                      <td className="border p-2">
                        <input
                          type="text"
                          value={editName}
                          onChange={e => setEditName(e.target.value)}
                          className="border p-1 rounded w-full"
                        />
                      </td>
                      <td className="border p-2">
                        <input
                          type="text"
                          value={editRole}
                          onChange={e => setEditRole(e.target.value)}
                          className="border p-1 rounded w-full"
                        />
                      </td>
                      <td className="border p-2 text-center">
                        <button
                          onClick={saveEdit}
                          className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 mr-2"
                        >
                          Save
                        </button>
                        <button
                          onClick={cancelEdit}
                          className="bg-gray-400 text-white px-3 py-1 rounded hover:bg-gray-500"
                        >
                          Cancel
                        </button>
                      </td>
                    </>
                  ) : (
                    <>
                      <td className="border p-2">{member.name}</td>
                      <td className="border p-2">{member.role}</td>
                      <td className="border p-2 text-center">
                        <button
                          className="bg-yellow-400 text-white px-3 py-1 rounded hover:bg-yellow-500 mr-2"
                          onClick={() => startEdit(member)}
                        >
                          Edit
                        </button>
                        <button
                          onClick={() => removeMember(member.id)}
                          className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                        >
                          Remove
                        </button>
                      </td>
                    </>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
          
        </div>
        
      </div>
      
      
      


      
    </div>
  )
}

export default App
