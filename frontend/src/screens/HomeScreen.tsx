import { useCallback, useEffect, useState } from "react";
import { ActivityIndicator, FlatList, SafeAreaView, StyleSheet, Text, View } from "react-native";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import ServiceCard from "../components/ServiceCard";
import { fetchServices } from "../services/serviceCatalog";
import type { RootStackParamList } from "../types/navigation";
import type { Service } from "../types/service";

type HomeScreenProps = NativeStackScreenProps<RootStackParamList, "Home">;

export default function HomeScreen({ navigation }: HomeScreenProps) {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let isMounted = true;

    async function loadServices() {
      try {
        setError(null);
        const serviceList = await fetchServices();

        if (isMounted) {
          setServices(serviceList);
        }
      } catch {
        if (isMounted) {
          setError("Unable to load services.");
        }
      } finally {
        if (isMounted) {
          setLoading(false);
        }
      }
    }

    loadServices();

    return () => {
      isMounted = false;
    };
  }, []);

  const handleBook = useCallback(
    (service: Service) => {
      navigation.navigate("BookingForm", { service });
    },
    [navigation]
  );

  if (loading) {
    return (
      <SafeAreaView style={styles.centered}>
        <ActivityIndicator color="#2563eb" size="large" />
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView style={styles.centered}>
        <Text style={styles.error}>{error}</Text>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        contentContainerStyle={styles.list}
        data={services}
        keyExtractor={(item) => item.id}
        ListHeaderComponent={
          <View style={styles.header}>
            <Text style={styles.title}>Choose a Service</Text>
            <Text style={styles.subtitle}>Book trusted home services in a few taps.</Text>
          </View>
        }
        renderItem={({ item }) => <ServiceCard service={item} onBook={handleBook} />}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  centered: {
    alignItems: "center",
    backgroundColor: "#f8fafc",
    flex: 1,
    justifyContent: "center",
    padding: 24
  },
  container: {
    backgroundColor: "#f8fafc",
    flex: 1
  },
  error: {
    color: "#dc2626",
    fontSize: 16,
    textAlign: "center"
  },
  header: {
    marginBottom: 18
  },
  list: {
    padding: 18,
    paddingBottom: 28
  },
  subtitle: {
    color: "#475569",
    fontSize: 15,
    lineHeight: 21,
    marginTop: 6
  },
  title: {
    color: "#0f172a",
    fontSize: 26,
    fontWeight: "800"
  }
});

