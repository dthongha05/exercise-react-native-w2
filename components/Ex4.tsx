import { useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  StyleSheet,
  Text,
  View,
} from "react-native";

interface ButtonProps {
  title: string;
  disabled?: boolean;
  loading?: boolean;
}

function PrimaryButton({
  title,
  disabled = false,
  loading = false,
}: ButtonProps) {
  const [focused, setFocused] = useState(false);

  return (
    <Pressable
      disabled={disabled || loading}
      onFocus={() => setFocused(true)}
      onBlur={() => setFocused(false)}
      style={({ pressed }) => [
        styles.primaryButton,
        pressed && styles.pressed,
        focused && styles.focused,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text style={styles.buttonText}>{title}</Text>
      )}
    </Pressable>
  );
}

function SecondaryButton({
  title,
  disabled = false,
  loading = false,
}: ButtonProps) {
  return (
    <Pressable
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.secondaryButton,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text style={styles.secondaryText}>{title}</Text>
      )}
    </Pressable>
  );
}

function IconButton({ title, disabled = false, loading = false }: ButtonProps) {
  return (
    <Pressable
      disabled={disabled || loading}
      style={({ pressed }) => [
        styles.iconButton,
        pressed && styles.pressed,
        disabled && styles.disabled,
      ]}
    >
      {loading ? (
        <ActivityIndicator />
      ) : (
        <Text style={styles.iconText}>{title}</Text>
      )}
    </Pressable>
  );
}

export default function Ex4() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Exercise 4 — Press States</Text>

      <PrimaryButton title="Primary Button" />

      <SecondaryButton title="Secondary Button" />

      <IconButton title="+" />

      <PrimaryButton title="Disabled Button" disabled />

      <PrimaryButton title="Loading Button" loading />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  heading: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  primaryButton: {
    padding: 14,
    marginBottom: 12,
    backgroundColor: "#222",
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
  },

  secondaryButton: {
    padding: 14,
    marginBottom: 12,
    borderWidth: 1,
    minHeight: 48,
    justifyContent: "center",
    alignItems: "center",
  },

  iconButton: {
    width: 48,
    height: 48,
    marginBottom: 12,
    justifyContent: "center",
    alignItems: "center",
    borderWidth: 1,
  },

  buttonText: {
    color: "#fff",
    fontWeight: "bold",
  },

  secondaryText: {
    fontWeight: "bold",
  },

  iconText: {
    fontSize: 24,
  },

  pressed: {
    opacity: 0.6,
  },

  focused: {
    borderWidth: 5,
  },

  disabled: {
    opacity: 0.4,
  },
});
