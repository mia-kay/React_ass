import { useState } from 'react'
import Users from './Users.jsx'
import './App.css'

function App() {
  const [users] = useState([
    {
      name: 'Ama Mensah',
      email: 'ama.mensah@example.com',
      gen: 24,
    },
    {
      name: 'Kwame Boateng',
      email: 'kwame.boateng@example.com',
      gen: 25,
    },
    {
      name: 'Abena Osei',
      email: 'abena.osei@example.com',
      gen: 26,
    },
    {
      name: 'Kofi Owusu',
      email: 'kofi.owusu@example.com',
      gen: 27,
    },
    {
      name: 'Efua Adjei',
      email: 'efua.adjei@example.com',
      gen: 28,
    },
  ])

  return (
    <main className="app">
      <header className="app-header">
        <h1>Users</h1>
        <p className="app-subtitle">{users.length} predefined users</p>
      </header>
      <Users users={users} />
    </main>
  )
}

export default App
