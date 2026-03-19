import { View, Text, TextInput, TouchableOpacity, StyleSheet, Image } from "react-native";
import { useRouter } from "expo-router";

export default function Menu() {

  const router = useRouter();

  return (
    <View style={styles.container}>
      
     
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push("/usuarios")}
        
      >
        <Text style={styles.text}>Administrar Usuarios</Text>
      </TouchableOpacity>
      
      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push("/materias")}
      >
        <Text style={styles.text}>Administrar Materias</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push("/roles")}
      >
        <Text style={styles.text}>Administrar       Roles</Text>
      </TouchableOpacity>

      <TouchableOpacity 
        style={styles.button}
        onPress={() => router.push("/carreras")}
      >
        <Text style={styles.text}>Administrar Carreras</Text>
      </TouchableOpacity>


      <TouchableOpacity 
        style={styles.logout}
        onPress={() =>  router.replace("/")}
      >
        <Text style={styles.text}>Cerrar sesión</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container:{ flex:1, justifyContent:"center", alignItems:"center" },
  title:{ fontSize:24, marginBottom:20 },
  button:{ backgroundColor:"#04284D", padding:15, borderRadius:10, marginBottom:10 },
  logout:{ backgroundColor:"red", padding:15, borderRadius:10 },
  text:{ color:"#fff" },
   logo: {
    width: 50,
    height: 50,
    marginBottom: 20,
    borderRadius: 60,
  },
});