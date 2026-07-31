import { Text, View, StyleSheet, Platform } from "react-native";
import * as Device from "expo-device";

export default function Index() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to Macro Zone!</Text>
      <Text style={styles.body}>
        You're currently running this app on {Platform.OS} version{" "}
        {Device.osVersion}
      </Text>
      <Text style={styles.body}>
        Device Model: {Device.modelName} ({Device.brand})
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 60,
    paddingHorizontal: 20,
    alignItems: "center",
    justifyContent: "center",
    backgroundColor: "#1a1a2e",
  },

  title: {
    fontSize: 30,
    fontWeight: "bold",
    color: "#fff",
  },

  body: {
    fontSize: 16,
    color: "#eee",
  },

  date: {
    fontSize: 14,
    color: "#a0a0b0",
    marginTop: 4,
    marginBottom: 30,
  },
});
