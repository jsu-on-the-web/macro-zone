import { Text, ScrollView } from "react-native";
import { globalStyles } from "@/styles/global";
import HomeHeader from "@/components/HomeHeader";
import { Link } from "expo-router";

export default function HomeScreen() {
  return (
    <ScrollView style={globalStyles.container}>
      <Text style={globalStyles.title}>MacroZone</Text>
      <HomeHeader />
      <Link href={"/meals"} style={{ fontSize: 18, color: "#007bff" }}>
        Go To Meals
      </Link>
    </ScrollView>
  );
}
