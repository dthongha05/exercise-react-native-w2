import { StyleSheet, Text, View } from "react-native";

function CourseCard({ title }: { title: string }) {
  return (
    <View style={styles.card}>
      <Text style={styles.title}>{title}</Text>
      <Text>React Native</Text>
    </View>
  );
}

export default function Ex7() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Exercise 7 — Responsive Grid</Text>

      <View style={styles.grid}>
        <CourseCard title="React Native" />
        <CourseCard title="TypeScript" />
        <CourseCard title="UI Design" />
        <CourseCard title="Mobile Testing" />
        <CourseCard title="API Development" />
        <CourseCard title="Database" />
      </View>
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

  grid: {
    flexDirection: "row",
    flexWrap: "wrap",
    gap: 12,
  },

  card: {
    flexBasis: 150,
    minWidth: 130,
    maxWidth: 220,
    flexGrow: 1,
    padding: 16,
    borderWidth: 1,
    marginBottom: 12,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
  },
});
