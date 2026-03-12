import { TouchableOpacity, Text, StyleSheet } from "react-native";

export default function Botao({ titulo, onPress }) {
  return (
    <TouchableOpacity style={styles.botao} onPress={onPress} activeOpacity={0.8}>
      <Text style={styles.text}>🚀 {titulo}</Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  botao: {
    backgroundColor: "#af4c4c",
    paddingVertical: 16,
    paddingHorizontal: 40,
    borderRadius: 30,

    shadowColor: "#000",
    shadowOpacity: 0.25,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 5 },

    elevation: 5
  },

  text: {
    color: "white",
    fontSize: 18,
    fontWeight: "bold",
    textAlign: "center"
  }
});