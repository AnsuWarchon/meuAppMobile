import { View, Text, StyleSheet, TouchableOpacity } from "react-native";

export default function Header() {
  return (
    <View style={styles.header}>

      <Text style={styles.logo}>📱 MeuApp</Text>

      <View style={styles.menu}>
        <TouchableOpacity>
          <Text style={styles.item}>Home</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.item}>Sobre</Text>
        </TouchableOpacity>

        <TouchableOpacity>
          <Text style={styles.item}>Contato</Text>
        </TouchableOpacity>
      </View>

    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    width: "100%",
    backgroundColor: "#4341bd",
    paddingVertical: 15,
    paddingHorizontal: 20,

    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center"
  },

  logo: {
    color: "white",
    fontSize: 20,
    fontWeight: "bold"
  },

  menu: {
    flexDirection: "row",
    gap: 15
  },

  item: {
    color: "white",
    fontSize: 16,
    fontWeight: "600"
  }
});