import { Text, View, StyleSheet } from "react-native";
import { globalStyles } from "@/styles/global";

export default function Index() {
  return (
    <View style={globalStyles.container}>
      <Text style={globalStyles.title}>Welcome to Macro Zone!</Text>
      <Text style={styles.date}>TODO: Add date check function here</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  date: {
    fontSize: 14,
    color: "#a0a0b0",
    marginTop: 4,
    marginBottom: 30,
  },
});
