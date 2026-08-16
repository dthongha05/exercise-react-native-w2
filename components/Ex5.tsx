import { FlatList, StyleSheet, Text, View } from "react-native";

interface Announcement {
  id: string;
  title: string;
  content: string;
}

const announcements: Announcement[] = [
  {
    id: "1",
    title: "Thông báo học phí",
    content: "Sinh viên kiểm tra học phí học kỳ mới.",
  },
  {
    id: "2",
    title: "Lịch thi cuối kỳ",
    content: "Lịch thi cuối kỳ đã được cập nhật.",
  },
  {
    id: "3",
    title: "Đăng ký môn học",
    content: "Sinh viên kiểm tra thời gian đăng ký môn học.",
  },
];

export default function Ex5() {
  return (
    <FlatList
      data={announcements}
      keyExtractor={(item) => item.id}
      renderItem={({ item }: { item: Announcement }) => (
        <View style={styles.item}>
          <Text style={styles.title}>{item.title}</Text>
          <Text>{item.content}</Text>
        </View>
      )}
      ItemSeparatorComponent={() => <View style={styles.separator} />}
      ListHeaderComponent={<Text style={styles.header}>Announcements</Text>}
      ListFooterComponent={
        <Text style={styles.footer}>End of announcements</Text>
      }
      ListEmptyComponent={<Text style={styles.empty}>Không có thông báo.</Text>}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  header: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
  },

  item: {
    paddingVertical: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
  },

  separator: {
    height: 1,
    backgroundColor: "#ddd",
  },

  footer: {
    marginTop: 20,
    textAlign: "center",
  },

  empty: {
    textAlign: "center",
  },
});
