import React from 'react'

import { useState } from 'react'

type Member = {
    id: number,
    name: string,
    role: string,
}

interface MemberProps {
    member: Member [],
    removeMember: (id: number) => void,
    
}

export const Member = ({ member, removeMember }: MemberProps) => {
  return (
    <div className="members-list">
      <h2 className="font-bold">Team Member Dashboard</h2> 
      <div className="box-border size-125 border-4 p-4 overflow-auto max-h-64 ...">
        <table className="w-full border-collapse border">
          <thead className="bg-gray-200 ">
            <tr>
              <th className="border p-2 text-left" >Name</th>
              <th className="border p-2 text-left">Role</th>
              <th className="border p-2 text-center">Action</th>
            </tr>
          </thead>

          <tbody>
            {member.map(m => (
              <tr key={m.id} className="hover:bg-gray-50">
                <td className="border p-2" >{m.name}</td>
                <td className="border p-2">{m.role}</td>
                <td className="border p-2 text-center">
                  <button
                    onClick={() => removeMember(m.id)}
                    className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
