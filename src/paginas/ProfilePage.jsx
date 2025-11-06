import React, { useState } from "react";
import { updateEntrenador } from "../funciones/entrenador";
import BarraNavegacion from "../Components/BarraNavegacion";

function ProfilePage() {
  let userData = localStorage.getItem("userData");
  let parsedUserData = JSON.parse(userData);

  const [nuevoNombre, setNuevoNombre] = useState("");
  const [nuevoApellido, setNuevoApellido] = useState("");
  const [nuevaPassword, setNuevaPassword] = useState("");
  const [confPassword, setconfPassword] = useState("");
  const [nombre, setNombre] = useState(parsedUserData.ent_nombre);
  const [apellido, setApellido] = useState(parsedUserData.ent_apellido);
  const email = parsedUserData.ent_email;

  const handleUpdateEntrenador = async (e) => {
    e.preventDefault(); 

    if (
      nuevaPassword !== confPassword ||
      nuevaPassword === "" ||
      confPassword === ""
    ) {
      alert("Las contraseñas no coinciden");
      return;
    } else if (nuevaPassword.length < 6 || confPassword.length < 6) {
      alert("La contraseña debe tener al menos 6 caracteres");
      return;
    }

    const result = await updateEntrenador(
      nuevoNombre || parsedUserData.ent_nombre,
      nuevoApellido || parsedUserData.ent_apellido,
      nuevaPassword || "defaultPassword", 
      email
    );

    userData = result.datos.user;
    localStorage.setItem("userData", JSON.stringify(userData));
    setNombre(userData.ent_nombre);
    setApellido(userData.ent_apellido);
    window.location.reload(); 
  };

  return (
    <div>
      <BarraNavegacion />

      <div className="profile-page bg-gray-50 min-h-screen flex flex-col justify-center items-center px-4">
        <div className="bg-white p-8 rounded-lg shadow-lg w-full max-w-md mt-6">
          <h1 className="text-2xl font-semibold text-center text-gray-800 mb-6">
            Perfil de Usuario
          </h1>

          {parsedUserData ? (
            <form onSubmit={handleUpdateEntrenador} className="space-y-6">
              <div>
                <p className="text-sm text-gray-600">
                  <strong>Correo electrónico (login):</strong> {email}
                </p>
              </div>

              <div className="form-group">
                <label
                  htmlFor="nuevoNombre"
                  className="block text-sm font-medium text-gray-600"
                >
                  Nombre
                </label>
                <input
                  type="text"
                  id="nuevoNombre"
                  placeholder={nombre}
                  value={nuevoNombre}
                  onChange={(e) => setNuevoNombre(e.target.value)}
                  className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="form-group">
                <label
                  htmlFor="nuevoApellido"
                  className="block text-sm font-medium text-gray-600"
                >
                  Apellido
                </label>
                <input
                  type="text"
                  id="nuevoApellido"
                  placeholder={apellido}
                  value={nuevoApellido}
                  onChange={(e) => setNuevoApellido(e.target.value)}
                  className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="form-group">
                <label
                  htmlFor="nuevaPassword"
                  className="block text-sm font-medium text-gray-600"
                >
                  Nueva Contraseña (mín 6 caracteres)
                </label>
                <input
                  type="password"
                  id="nuevaPassword"
                  value={nuevaPassword}
                  onChange={(e) => setNuevaPassword(e.target.value)}
                  className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="form-group">
                <label
                  htmlFor="confPassword"
                  className="block text-sm font-medium text-gray-600"
                >
                  Confirmar Nueva Contraseña
                </label>
                <input
                  type="password"
                  id="confPassword"
                  value={confPassword}
                  onChange={(e) => setconfPassword(e.target.value)}
                  className="w-full px-4 py-2 mt-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-sky-500"
                />
              </div>

              <div className="form-group">
                <button
                  type="submit"
                  className="w-full bg-sky-500 text-white py-3 rounded-full text-lg font-semibold transition hover:bg-sky-600 hover:scale-105 focus:outline-none shadow-md"
                >
                  Actualizar datos
                </button>
              </div>
            </form>
          ) : (
            <p className="text-center text-gray-600">
              No hay datos de usuario disponibles.
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

export default ProfilePage;
