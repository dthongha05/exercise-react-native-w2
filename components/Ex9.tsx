import { useState } from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";

export default function Ex9() {
  const [name, setName] = useState("");
  const [studentId, setStudentId] = useState("");
  const [email, setEmail] = useState("");
  const [summary, setSummary] = useState("");

  const nameError =
    name.length > 0 && name.trim() === ""
      ? "Họ và tên không được chỉ chứa khoảng trắng."
      : "";

  const idError =
    studentId.length > 0 && !/^\d{8}$/.test(studentId)
      ? "Mã sinh viên phải gồm 8 chữ số."
      : "";

  const emailError =
    email.length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
      ? "Email không đúng định dạng."
      : "";

  const summaryError =
    summary.length > 100 ? "Mô tả không được vượt quá 100 ký tự." : "";

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercise 9 — Validation</Text>

      <Text style={styles.label}>Họ và tên</Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Nhập họ và tên"
      />

      {nameError ? <Text style={styles.error}>{nameError}</Text> : null}

      <Text style={styles.label}>Mã sinh viên</Text>

      <TextInput
        style={styles.input}
        value={studentId}
        onChangeText={setStudentId}
        placeholder="Ví dụ: 23701761"
        keyboardType="numeric"
      />

      {idError ? <Text style={styles.error}>{idError}</Text> : null}

      <Text style={styles.label}>Email</Text>

      <TextInput
        style={styles.input}
        value={email}
        onChangeText={setEmail}
        placeholder="student@gmail.com"
        keyboardType="email-address"
      />

      {emailError ? <Text style={styles.error}>{emailError}</Text> : null}

      <Text style={styles.label}>Mô tả</Text>

      <TextInput
        style={[styles.input, styles.summary]}
        value={summary}
        onChangeText={setSummary}
        placeholder="Nhập mô tả"
        multiline
      />

      {summaryError ? <Text style={styles.error}>{summaryError}</Text> : null}
    </View>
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
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    fontWeight: "bold",
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    padding: 12,
    marginBottom: 4,
    fontSize: 16,
  },

  summary: {
    height: 80,
    textAlignVertical: "top",
  },

  error: {
    marginBottom: 12,
    color: "red",
  },
});
