import { StyleSheet, Text, View } from "react-native";
import PrimaryButton from "./PrimaryButton";
import type { Service } from "../types/service";

type ServiceCardProps = {
  service: Service;
  onBook: (service: Service) => void;
};

const currencyFormatter = new Intl.NumberFormat("en-IN", {
  currency: "INR",
  maximumFractionDigits: 0,
  style: "currency"
});

export default function ServiceCard({ service, onBook }: ServiceCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.content}>
        <Text style={styles.name}>{service.name}</Text>
        <Text style={styles.description}>{service.description}</Text>
        <Text style={styles.price}>{currencyFormatter.format(service.price)}</Text>
      </View>
      <PrimaryButton title="Book Now" onPress={() => onBook(service)} />
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: "#ffffff",
    borderColor: "#e2e8f0",
    borderRadius: 8,
    borderWidth: 1,
    marginBottom: 14,
    padding: 16
  },
  content: {
    marginBottom: 14
  },
  description: {
    color: "#475569",
    fontSize: 14,
    lineHeight: 20,
    marginTop: 6
  },
  name: {
    color: "#0f172a",
    fontSize: 18,
    fontWeight: "800"
  },
  price: {
    color: "#0f766e",
    fontSize: 17,
    fontWeight: "800",
    marginTop: 10
  }
});

