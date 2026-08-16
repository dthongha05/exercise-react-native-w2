import { SectionList, StyleSheet, Text, View } from "react-native";

interface Announcement {
  id: string;
  title: string;
  content: string;
}

const sections = [
  {
    title: "Today",
    data: [
      {
        id: "1",
        title: "Thông báo học phí",
        content: "Kiểm tra học phí học kỳ mới.",
      },
      {
        id: "2",
        title: "Lịch học hôm nay",
        content: "Lịch học đã được cập nhật.",
      },
    ],
  },
  {
    title: "This Week",
    data: [
      {
        id: "3",
        title: "Lịch thi cuối kỳ",
        content: "Lịch thi cuối kỳ đã được cập nhật.",
      },
      {
        id: "4",
        title: "Đăng ký môn học",
        content: "Thời gian đăng ký môn học đã mở.",
      },
    ],
  },
  {
    title: "Earlier",
    data: [
      {
        id: "5",
        title: "Thông báo học bổng",
        content: "Danh sách học bổng đã được công bố.",
      },
    ],
  },
];

export default function Ex6() {
  return (
    <SectionList
      sections={sections}
      keyExtractor={(item) => item.id}
      renderItem={({ item }: { item: Announcement }) => (
        <View style={styles.item}>
          <Text style={styles.title}>{item.title}</Text>
          <Text>{item.content}</Text>
        </View>
      )}
      renderSectionHeader={({ section }) => (
        <Text style={styles.sectionHeader}>{section.title}</Text>
      )}
      stickySectionHeadersEnabled={true}
      contentContainerStyle={styles.container}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  sectionHeader: {
    fontSize: 20,
    fontWeight: "bold",
    backgroundColor: "#eeeeee",
    padding: 8,
  },

  item: {
    paddingVertical: 14,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
