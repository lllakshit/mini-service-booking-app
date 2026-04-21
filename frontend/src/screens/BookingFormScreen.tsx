import { useEffect } from "react";
import { KeyboardAvoidingView, Platform, SafeAreaView, ScrollView, StyleSheet, Text, TextInput, View } from "react-native";
import { useForm } from "react-hook-form";
import type { NativeStackScreenProps } from "@react-navigation/native-stack";
import FormInput from "../components/FormInput";
import PrimaryButton from "../components/PrimaryButton";
import { clearBookingError, createBooking } from "../store/bookingSlice";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import type { RootStackParamList } from "../types/navigation";

type BookingFormScreenProps = NativeStackScreenProps<RootStackParamList, "BookingForm">;

type BookingFormValues = {
  name: string;
  email: string;
  phone: string;
  date: string;
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const phonePattern = /^\d+$/;
const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export default function BookingFormScreen({ navigation, route }: BookingFormScreenProps) {
  const { service } = route.params;
  const dispatch = useAppDispatch();
  const { loading, error } = useAppSelector((state) => state.booking);
  const { control, handleSubmit } = useForm<BookingFormValues>({
    defaultValues: {
      date: "",
      email: "",
      name: "",
      phone: ""
    },
    mode: "onTouched"
  });

  useEffect(() => {
    dispatch(clearBookingError());
  }, [dispatch]);

  async function onSubmit(values: BookingFormValues) {
    const result = await dispatch(
      createBooking({
        date: values.date.trim(),
        email: values.email.trim(),
        name: values.name.trim(),
        phone: values.phone.trim(),
        service: service.name
      })
    );

    if (createBooking.fulfilled.match(result)) {
      navigation.replace("BookingConfirmation", {
        booking: result.payload
      });
    }
  }

  return (
    <SafeAreaView style={styles.container}>
      <KeyboardAvoidingView
        behavior={Platform.OS === "ios" ? "padding" : undefined}
        style={styles.keyboardView}
      >
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          <View style={styles.serviceBox}>
            <Text style={styles.serviceLabel}>Selected Service</Text>
            <TextInput editable={false} style={styles.disabledInput} value={service.name} />
          </View>

          <FormInput
            autoCapitalize="words"
            control={control}
            label="Name"
            name="name"
            placeholder="Enter your name"
            rules={{
              required: "Name is required"
            }}
          />

          <FormInput
            autoCapitalize="none"
            control={control}
            keyboardType="email-address"
            label="Email"
            name="email"
            placeholder="you@example.com"
            rules={{
              pattern: {
                message: "Enter a valid email address",
                value: emailPattern
              },
              required: "Email is required"
            }}
          />

          <FormInput
            control={control}
            keyboardType="number-pad"
            label="Phone"
            name="phone"
            placeholder="Enter phone number"
            rules={{
              pattern: {
                message: "Phone must contain numbers only",
                value: phonePattern
              },
              required: "Phone is required"
            }}
          />

          <FormInput
            autoCapitalize="none"
            control={control}
            keyboardType="numbers-and-punctuation"
            label="Date"
            name="date"
            placeholder="YYYY-MM-DD"
            rules={{
              pattern: {
                message: "Use YYYY-MM-DD format",
                value: datePattern
              },
              required: "Date is required"
            }}
          />

          {error ? <Text style={styles.submitError}>{error}</Text> : null}

          <PrimaryButton
            loading={loading}
            onPress={handleSubmit(onSubmit)}
            style={styles.submitButton}
            title="Confirm Booking"
          />
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: "#f8fafc",
    flex: 1
  },
  content: {
    padding: 18,
    paddingBottom: 32
  },
  disabledInput: {
    backgroundColor: "#e2e8f0",
    borderColor: "#cbd5e1",
    borderRadius: 8,
    borderWidth: 1,
    color: "#0f172a",
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14
  },
  keyboardView: {
    flex: 1
  },
  serviceBox: {
    marginBottom: 8
  },
  serviceLabel: {
    color: "#334155",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8
  },
  submitButton: {
    marginTop: 16
  },
  submitError: {
    color: "#dc2626",
    fontSize: 14,
    marginTop: 14,
    textAlign: "center"
  }
});

