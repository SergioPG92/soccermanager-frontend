const API_URL = 'https://apisoccermanager.sergiopg.dev/api';  // Base URL de la API

// Función para hacer login
// Función para hacer login
const login = async (email, password) => {
    try {
      const response = await fetch('https://apisoccermanager.sergiopg.dev/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          ent_email: email,
          ent_password: password,
        }),
      });
  
      const data = await response.json();
  
      if (response.ok) {
        localStorage.setItem('authToken', data.access_token); // Guardamos el token en localStorage
        localStorage.setItem('userData', JSON.stringify(data.user)); // Guardamos la información del usuario
        return { success: true, token: data.access_token, user: data.user };
      } else {
        return { success: false, message: data.message || 'Error al iniciar sesión' };
      }
    } catch (error) {
      console.error('Error en login:', error);
      return { success: false, message: 'Error en el servidor' };
    }
  };
  

// Función para hacer logout
const logout = () => {
  localStorage.removeItem('authToken');
};

// Función para registrar un nuevo usuario
const register = async (email, password, password_confirm, nombre, apellido) => {
  try {
    const response = await fetch(`${API_URL}/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        ent_email: email,
        ent_password: password,
        ent_password_confirmation:password_confirm,
        ent_nombre: nombre,
        ent_apellido: apellido
      }),
    });

    const data = await response.json();

    if (response.ok) {
      //return { success: true, message: 'Registro exitoso' };
      return {success:true, message:'Éxito', datos:data};
    } else {
      return { success: false, message: data.message };
    }
  } catch (error) {
    console.error('Error en registro:', error);
    return { success: false, message: 'Error en el servidor' };
  }
};


// Función para obtener el perfil del usuario
const getProfile = async () => {
  const token = localStorage.getItem('authToken');
  if (!token) {
    throw new Error('No estás logueado');
  }

  try {
    const response = await fetch(`${API_URL}/profile`, {
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
      },
    });

    const data = await response.json();

    if (response.ok) {
      return data;
    } else {
      throw new Error('No se pudo obtener el perfil');
    }
  } catch (error) {
    console.error('Error obteniendo el perfil:', error);
    throw error;
  }
};

// Función para verificar si el usuario está logueado
const isUserLoggedIn = () => {
  const token = localStorage.getItem('authToken');
  return token !== null;
};

// ✅ Exportamos todas las funciones necesarias
export {
  login,
  logout,
  register,
  getProfile,
  isUserLoggedIn
};
