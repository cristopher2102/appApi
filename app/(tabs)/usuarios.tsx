import React, { useEffect, useState } from "react";
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  Alert,
} from "react-native";

import {
  getUsuarios,
  crearUsuario,
  eliminarUsuario,
  actualizarUsuario,
} from "../services/api";

export default function Usuarios() {
  const [usuarios, setUsuarios] = useState<any[]>([]);

  const [form, setForm] = useState({
    nombre: "",
    apaterno: "",
    amaterno: "",
    email: "",
    password: "",
    telefono: "",
    activo: 1,
  });

  const [editando, setEditando] = useState(false);
  const [idEditando, setIdEditando] = useState<number | null>(null);

  // CARGAR USUARIOS
  const cargarUsuarios = async () => {
    try {
      const data = await getUsuarios();
      setUsuarios(data);
    } catch (error) {
      console.log("Error cargar:", error);
    }
  };

  useEffect(() => {
    cargarUsuarios();
  }, []);

  //  MANEJAR INPUTS
  const handleChange = (campo: string, valor: any) => {
    setForm({ ...form, [campo]: valor });
  };

  //  CREAR /  EDITAR
  const guardarUsuario = async () => {
    try {
      if (!form.nombre || !form.email || !form.password) {
        Alert.alert("Error", "Nombre, email y password son obligatorios");
        return;
      }

      if (editando && idEditando !== null) {
        await actualizarUsuario(idEditando, form);
        Alert.alert("Usuario actualizado");
      } else {
        await crearUsuario(form);
        Alert.alert("Usuario creado");
      }

      limpiarFormulario();
      await cargarUsuarios(); //  refresca lista
    } catch (error) {
      console.log("Error guardar:", error);
      Alert.alert("Error al guardar");
    }
  };

  // ELIMINAR
  const borrarUsuario = (id: number) => {
    Alert.alert("Confirmar", "¿Eliminar usuario?", [
      { text: "Cancelar" },
      {
        text: "Sí",
        onPress: async () => {
          try {
            await eliminarUsuario(id);
            await cargarUsuarios(); //  refresca lista
          } catch (error) {
            console.log("Error eliminar:", error);
            Alert.alert("Error al eliminar");
          }
        },
      },
    ]);
  };

  //  EDITAR
  const editarUsuario = (usuario: any) => {
    setForm({
      nombre: usuario.nombre || "",
      apaterno: usuario.apaterno || "",
      amaterno: usuario.amaterno || "",
      email: usuario.email || "",
      password: usuario.password || "",
      telefono: usuario.telefono || "",
      activo: usuario.activo ?? 1,
    });

    setIdEditando(usuario.id);
    setEditando(true);
  };

  //  LIMPIAR
  const limpiarFormulario = () => {
    setForm({
      nombre: "",
      apaterno: "",
      amaterno: "",
      email: "",
      password: "",
      telefono: "",
      activo: 1,
    });

    setEditando(false);
    setIdEditando(null);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>USUARIOS</Text>

      {/* FORMULARIO */}
      <TextInput
        style={styles.input}
        placeholder="Nombre"
        value={form.nombre}
        onChangeText={(text) => handleChange("nombre", text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Apellido paterno"
        value={form.apaterno}
        onChangeText={(text) => handleChange("apaterno", text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Apellido materno"
        value={form.amaterno}
        onChangeText={(text) => handleChange("amaterno", text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Email"
        value={form.email}
        onChangeText={(text) => handleChange("email", text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Password"
        secureTextEntry
        value={form.password}
        onChangeText={(text) => handleChange("password", text)}
      />

      <TextInput
        style={styles.input}
        placeholder="Teléfono"
        value={form.telefono}
        onChangeText={(text) => handleChange("telefono", text)}
      />

      <TouchableOpacity style={styles.button} onPress={guardarUsuario}>
        <Text style={styles.buttonText}>
          {editando ? "Actualizar" : "Guardar"}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        style={[styles.button, { backgroundColor: "#999" }]}
        onPress={limpiarFormulario}
      >
        <Text style={styles.buttonText}>Limpiar</Text>
      </TouchableOpacity>

      {/* LISTA */}
      <FlatList
        data={usuarios}
        extraData={usuarios}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text>
              {item.nombre} {item.apaterno ?? ""} {item.amaterno ?? ""}
            </Text>
            <Text>{item.email}</Text>
            <Text>{item.telefono}</Text>
            <Text>Activo: {item.activo ? "Sí" : "No"}</Text>

            <View style={styles.actions}>
              <TouchableOpacity
                style={styles.edit}
                onPress={() => editarUsuario(item)}
              >
                <Text style={styles.text}>Editar</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.delete}
                onPress={() => borrarUsuario(item.id)}
              >
                <Text style={styles.text}>Eliminar</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
      />
    </View>
  );
}

//  ESTILOS
const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: "#f2f2f2" },

  title: {
    fontSize: 22,
    fontWeight: "bold",
    marginBottom: 10,
  },

  input: {
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },

  button: {
    backgroundColor: "#04284D",
    padding: 12,
    borderRadius: 8,
    alignItems: "center",
    marginBottom: 10,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  card: {
    backgroundColor: "#fff",
    padding: 10,
    marginBottom: 10,
    borderRadius: 8,
  },

  actions: {
    flexDirection: "row",
    marginTop: 10,
  },

  edit: {
    backgroundColor: "#007BFF",
    padding: 8,
    marginRight: 10,
    borderRadius: 5,
  },

  delete: {
    backgroundColor: "#B00020",
    padding: 8,
    borderRadius: 5,
  },

  text: {
    color: "#fff",
  },
});