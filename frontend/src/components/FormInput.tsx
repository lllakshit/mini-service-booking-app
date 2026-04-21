import { StyleSheet, Text, TextInput, type KeyboardTypeOptions } from "react-native";
import { Controller, type Control, type FieldValues, type Path, type RegisterOptions } from "react-hook-form";

type FormInputProps<T extends FieldValues> = {
  control: Control<T>;
  name: Path<T>;
  label: string;
  placeholder?: string;
  keyboardType?: KeyboardTypeOptions;
  autoCapitalize?: "none" | "sentences" | "words" | "characters";
  rules?: RegisterOptions<T, Path<T>>;
};

export default function FormInput<T extends FieldValues>({
  control,
  name,
  label,
  placeholder,
  keyboardType = "default",
  autoCapitalize = "sentences",
  rules
}: FormInputProps<T>) {
  return (
    <Controller
      control={control}
      name={name}
      rules={rules}
      render={({ field: { onBlur, onChange, value }, fieldState: { error } }) => (
        <>
          <Text style={styles.label}>{label}</Text>
          <TextInput
            autoCapitalize={autoCapitalize}
            keyboardType={keyboardType}
            onBlur={onBlur}
            onChangeText={onChange}
            placeholder={placeholder}
            placeholderTextColor="#94a3b8"
            style={[styles.input, error ? styles.inputError : null]}
            value={String(value || "")}
          />
          {error?.message ? <Text style={styles.error}>{error.message}</Text> : null}
        </>
      )}
    />
  );
}

const styles = StyleSheet.create({
  error: {
    color: "#dc2626",
    fontSize: 13,
    marginBottom: 10,
    marginTop: 4
  },
  input: {
    backgroundColor: "#ffffff",
    borderColor: "#cbd5e1",
    borderRadius: 8,
    borderWidth: 1,
    color: "#0f172a",
    fontSize: 16,
    minHeight: 48,
    paddingHorizontal: 14
  },
  inputError: {
    borderColor: "#dc2626"
  },
  label: {
    color: "#334155",
    fontSize: 14,
    fontWeight: "700",
    marginBottom: 8,
    marginTop: 12
  }
});

