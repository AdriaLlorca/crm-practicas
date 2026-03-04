import { useEffect, useState } from 'react'
import { supabase } from './supabaseClient'


function App() {
  const [datos, setDatos] = useState([])

  useEffect(() => {
    getUsuarios()
  }, [])

  console.log("URL:", import.meta.env.VITE_SUPABASE_URL);
console.log("Key cargada:", !!import.meta.env.VITE_SUPABASE_ANON_KEY); // Saldrá true si la detecta


  async function getUsuarios() {
    // 'usuarios' es el nombre de tu tabla en Supabase
    const { data } = await supabase.from('usuarios').select()
    setDatos(data)
  }

// En el return de tu App.jsx
return (
  <div>
    <h1>Lista de Usuarios</h1>
    <ul>
      {/* Añadimos 'datos &&' para que solo intente leer si hay datos */}
      {datos && datos.length > 0 ? (
        datos.map((u) => (
          <li key={u.id}>{u.nombre}</li>
        ))
      ) : (
        <p>No hay datos o cargando...</p>
      )}
    </ul>
  </div>
)

}

export default App
