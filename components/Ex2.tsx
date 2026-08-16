import { StyleSheet, Text, View } from "react-native";

interface InfoRowProps {
  label: string;
  value: string;
  emphasized?: boolean;
}

function InfoRow({ label, value, emphasized = false }: InfoRowProps) {
  return (
    <View style={styles.row}>
      <Text style={styles.label}>{label}</Text>

      <Text style={[styles.value, emphasized && styles.emphasized]}>
        {value}
      </Text>
    </View>
  );
}

export default function Ex2() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Exercise 2 — Text Stress Test</Text>

      <InfoRow label="Mã số sinh viên tại trường" value="23701761" />

      <InfoRow
        label="Ngành học được đào tạo bởi IUH"
        value="Công nghệ thông tin - Kỹ thuật phần mềm 19A"
        emphasized
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    // flex: 1,
    padding: 20,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 24,
  },

  row: {
    flexDirection: "row",
    alignItems: "flex-start",
    marginBottom: 16,
  },

  label: {
    // before: 18
    fontSize: 28,
    fontWeight: "600",
    width: 120,
  },

  value: {
    // before: 18
    fontSize: 28,
    flex: 1,
  },

  emphasized: {
    fontWeight: "bold",
  },
});
