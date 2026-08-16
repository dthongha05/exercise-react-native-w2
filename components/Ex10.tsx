import { Pressable, StyleSheet, Text, TextInput, View } from "react-native";

export default function Ex10() {
  return (
    <View style={styles.container}>
      {/* LỖI 7*/}
      <Text style={styles.title}>Student Profile</Text>

      <Text style={styles.label}>Họ và tên</Text>

      <TextInput style={styles.input} placeholder="Nhập họ và tên" />

      {/* LỖI 1 + 2 + 3 + 4 + 5 */}
      {/* trước fix */}
      {/* <Pressable style={styles.smallButton}>
        <Text>✓</Text>
      </Pressable> */}

      <Text style={styles.status}>Đang học</Text>

      <Text style={styles.description}>
        Sinh viên đang tham gia chương trình đào tạo Công nghệ thông tin.
      </Text>
      <Pressable
        style={styles.checkButton}
        accessibilityLabel="Hoàn thành"
        accessibilityRole="button"
        accessibilityState={{ disabled: false }}
      >
        <Text>✓</Text>
      </Pressable>

      <Pressable style={styles.saveButton}>
        <Text style={styles.buttonText}>Lưu</Text>
      </Pressable>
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
    // height: 30, //bỏ dòng này
    marginBottom: 20,
  },

  label: {
    fontSize: 16,
    marginBottom: 6,
  },

  input: {
    borderWidth: 1,
    padding: 12,
    marginBottom: 10,
  },

  smallButton: {
    // trước fix: 24x24
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },

  status: {
    // trước fix: gray
    color: "blue",
    fontSize: 16,
    marginBottom: 20,
  },

  description: {
    fontSize: 16,
    marginBottom: 20,
  },

  saveButton: {
    padding: 14,
    backgroundColor: "black",
  },

  buttonText: {
    color: "white",
    textAlign: "center",
  },
  checkButton: {
    width: 48,
    height: 48,
    alignItems: "center",
    justifyContent: "center",
    marginBottom: 20,
  },
});
