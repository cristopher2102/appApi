import React, { useState } from "react";
import { View, Text, TextInput, TouchableOpacity, StyleSheet, Alert } from "react-native";
import { useRouter } from "expo-router";
import { loginUsuario } from "../services/api";

export default function Login() {

  const router = useRouter();
   const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const user = await loginUsuario(email, password);

      Alert.alert("Bienvenido", user.nombre);

      //  REDIRIGE AL MENU
   router.replace("/menu" as any);

    } catch (error: any) {
      Alert.alert("Error", "Credenciales incorrectas");
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Iniciar Sesión</Text>
     
    <TextInput
     style={styles.input}
     placeholder="Correo electrónico"
      value={email}
      onChangeText={setEmail}
    />
      <TextInput
        style={styles.input}
        placeholder="Contraseña"
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity style={styles.button} onPress={handleLogin}>
        <Text style={styles.buttonText}>Iniciar</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, justifyContent:"center", alignItems:"center", padding:20 },
  title: { fontSize:26, marginBottom:20 },
  input: {
    width:"100%",
    height:50,
    borderWidth:1,
    marginBottom:10,
    borderRadius:10,
    paddingHorizontal:10   
  },
  button: {
    backgroundColor:"#04284D",
    padding:15,
    width:"100%",
    borderRadius:10,
    alignItems:"center"
  },
  buttonText: { color:"#fff" }
});