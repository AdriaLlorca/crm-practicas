import { Auth } from '@supabase/auth-ui-react'
import { ThemeSupa } from '@supabase/auth-ui-shared'
import { supabase } from './supabaseClient'

function Login() {
  return (
    <div style={{ padding: '50px', maxWidth: '450px', margin: '0 auto' }}>
      <h2 style={{ textAlign: 'center' }}>Acceso Empresas</h2>
      <Auth
        supabaseClient={supabase}
        appearance={{ theme: ThemeSupa }}
        providers={['google']} // Opcional: puedes quitarlo si no quieres Google
        // Esto traduce el formulario al español
        localization={{
          variables: {
            sign_in: { email_label: 'Correo', password_label: 'Contraseña', button_label: 'Entrar' },
            sign_up: { email_label: 'Correo empresa', password_label: 'Contraseña', button_label: 'Registrarse' }
          }
        }}
      />
    </div>
  )
}

export default Login
