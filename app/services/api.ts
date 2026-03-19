const API = "http://127.0.0.1:8000/api"

export const getUsuarios = async () => {
const res = await fetch(`${API}/usuarios`)
return await res.json()
}

export const crearUsuario = async (data:any) => {

await fetch(`${API}/usuarios`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
})

}

export const eliminarUsuario = async (id:number) => {

await fetch(`${API}/usuarios/${id}`,{
method:"DELETE"
})

}

export const getMaterias = async () => {

const res = await fetch(`${API}/materias`)
return await res.json()

}

export const crearMateria = async (data:any) => {

await fetch(`${API}/materias`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
})

}

export const eliminarMateria = async (id:number) => {

await fetch(`${API}/materias/${id}`,{
method:"DELETE"
})

}
//get roles
export const getRoles = async () => {
const res = await fetch(`${API}/roles`)
return await res.json()
}
//crear roles
export const crearRol = async (data:any) => {

await fetch(`${API}/roles`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
})

}
//eliminar roles
export const eliminarRol = async (id:number) => {

await fetch(`${API}/roles/${id}`,{
method:"DELETE"
})
}

export const getCarreras = async () => {
const res = await fetch(`${API}/carreras`)
return await res.json()
}

export const crearCarrera = async (data:any) => {
await fetch(`${API}/carreras`,{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify(data)
})
}

export const eliminarCarrera = async (id:number) => {

await fetch(`${API}/carreras/${id}`,{
method:"DELETE"
})
}

//autentificación
export const loginUsuario = async (correo: string, password: string) => {
  const res = await fetch(`${API}/usuarios`);
  const usuarios = await res.json();

  const usuario = usuarios.find(
    (u: any) => u.email === correo && u.password === password
  );

  if (!usuario) {
    throw new Error("Credenciales incorrectas");
  }

  return usuario;
};
// ACTUALIZAR USUARIOS
export const actualizarUsuario = async (id: number, data: any) => {
  await fetch(`${API}/usuarios/${id}`, {
    method: "PUT", 
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
};
//actualizar roles
export const actualizarRol = async (id: number, data: any) => {
  await fetch(`${API}/roles/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
      "Accept": "application/json", // 🔥 IMPORTANTE
    },
    body: JSON.stringify(data),
  });
};