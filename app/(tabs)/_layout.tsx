import { Tabs } from "expo-router";

export default function TabsLayout() {
  return (
    <Tabs>

      {/* LOGIN OCULTO */}
      <Tabs.Screen
        name="index"
        options={{
          title: "Autentificacion de usuarios",
          href: null, 
        }}
      />

      {/* MENÚ */}
      <Tabs.Screen
        name="menu"
        options={{
          title: "MENÚ PRINCIPAL",
        }}
      />
      <Tabs.Screen
        name="usuarios"
        options={{
          title: "ADMINISTRACIÓN DE USUARIOS",
          href: null,
        }}
      />
      <Tabs.Screen
        name="materias"
        options={{
          title: "ADMINISTRACIÓN DE MATERIAS",
          href: null,
        }}
      />
      <Tabs.Screen
        name="roles"
        options={{
          title: "ADMINISTRACIÓN DE ROLES",
          href: null,
        }}
      />
      <Tabs.Screen
        name="carreras"
        options={{
          title: "ADMINISTRACIÓN DE CARRERAS",
          href: null,
        }}
      />

      

    </Tabs>
  );
}