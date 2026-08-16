import { StyleSheet, Text, TextInput, View } from "react-native";
//fix
import { KeyboardAvoidingView, ScrollView, Platform } from "react-native";

export default function Ex8() {
  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === "ios" ? "padding" : "height"}
    >
      <ScrollView
        contentContainerStyle={styles.content}
        keyboardShouldPersistTaps="handled"
      >
        <View style={styles.container}>
          <Text style={styles.title}>Exercise 8 — Keyboard Test</Text>

          <TextInput style={styles.input} placeholder="Họ và tên" />

          <TextInput style={styles.input} placeholder="Mã sinh viên" />

          <TextInput style={styles.input} placeholder="Email" />

          <TextInput style={styles.input} placeholder="Ngành học" />

          <TextInput style={styles.input} placeholder="Số điện thoại" />

          <TextInput style={styles.input} placeholder="Mô tả" />
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 30,
  },

  input: {
    borderWidth: 1,
    padding: 14,
    marginBottom: 36,
    fontSize: 16,
  },
  //fix
  content: {
    padding: 20,
    paddingBottom: 40,
  },
});
