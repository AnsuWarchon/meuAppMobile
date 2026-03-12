import React from "react";
import { View, StyleSheet, Alert } from "react-native";

import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Botao from "@/components/Botao";

export default function HomeScreen() {
  return (
    <View style={styles.page}>
      <View style={styles.phone}>
        <Header />

        <View style={styles.center}>
          <Botao
            titulo="Clique aqui"
            onPress={() => Alert.alert("Botão clicado")}
          />
        </View>

        <Footer />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  page: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
    backgroundColor: "#ddd",
  },

  phone: {
    width: 375,
    height: 667,
    backgroundColor: "#fff",
  },

  center: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});