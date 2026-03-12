import { View, Text, StyleSheet } from "react-native";

export default function Footer() {
  return (
    <View style={styles.footer}>
      <Text style={styles.text}> 
        © 2026


  andersonwarchon2@email.com
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  footer: {
    backgroundColor: "black",
    padding: 20,
    width: "100%",
    alignItems: "center",
    position: "absolute",
    bottom: 0
  },
  text: {
    color: "white"
  }
});