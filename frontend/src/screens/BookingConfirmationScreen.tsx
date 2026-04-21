import { SafeAreaView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import PrimaryButton from "../components/PrimaryButton";
import type { RootStackParamList } from "../types/navigation";

type BookingConfirmationScreenProps = NativeStackScreenProps<
  RootStackParamList,
  "BookingConfirmation"
>;

export default function BookingConfirmationScreen({
  navigation,
  route
}: BookingConfirmationScreenProps) {
  const { booking } = route.params;

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.panel}>
        <View style={styles.badge}>
          <Text style={styles.badgeText}>✓</Text>
        </View>
        <Text style={styles.title}>Booking Confirmed</Text>
        <Text style={styles.subtitle}>Your service booking has been created successfully.</Text>

        <View style={styles.details}>
          <View style={styles.row}>
            <Text style={styles.label}>Booking ID</Text>
            <Text style={styles.value}>{booking.id}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Name</Text>
            <Text style={styles.value}>{booking.name}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Service</Text>
            <Text style={styles.value}>{booking.service}</Text>
          </View>
          <View style={styles.row}>
            <Text style={styles.label}>Date</Text>
            <Text style={styles.value}>{booking.date}</Text>
          </View>
        </View>

        <PrimaryButton title="Back to Services" onPress={() => navigation.navigate("Home")} />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: "center",
    alignSelf: "center",
    backgroundColor: "#dcfce7",
    borderRadius: 36,
    height: 72,
    justifyContent: "center",
    marginBottom: 18,
    width: 72
  },
  badgeText: {
    color: "#16a34a",
    fontSize: 34,
    fontWeight: "900"
  },
  container: {
    backgroundColor: "#f8fafc",
    flex: 1,
    justifyContent: "center",
    padding: 18
  },
  details: {
    borderColor: "#e2e8f0",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 22,
    marginTop: 20,
    overflow: "hidden"
  },
  label: {
    color: "#64748b",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 4
  },
  panel: {
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
    borderRadius: 8,
    borderWidth: 1,
    padding: 20
  },
  row: {
    borderBottomColor: "#e2e8f0",
    borderBottomWidth: 1,
    padding: 14
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 21,
    textAlign: "center"
  },
  title: {
    color: "#0f172a",
    fontSize: 25,
    fontWeight: "900",
    marginBottom: 8,
    textAlign: "center"
  },
  value: {
    color: "#0f172a",
    fontSize: 16,
    fontWeight: "700"
  }
});

