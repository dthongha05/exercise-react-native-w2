import { Image, StyleSheet, Text, View } from "react-native";

//lan2
import { useState } from "react";
import { ActivityIndicator } from "react-native";

interface CourseCardProps {
  title: string;
  instructor: string;
  image: "local" | "remote" | "failed";
  //lan4
  decorative?: boolean;
}

function CourseCard({ title, instructor, image, decorative }: CourseCardProps) {
  //lan2
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);
  let imageSource;

  if (image === "local") {
    imageSource = require("../assets/course.png");
  } else if (image === "remote") {
    imageSource = {
      uri: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3",
    };
  } else {
    imageSource = {
      uri: "https://example.com/invalid-image.jpg",
    };
  }

  return (
    <View style={styles.card}>
      {/* lan1 */}
      {/* <Image source={imageSource} style={styles.image} /> */}
      {/* lan2 */}
      <Image
        source={imageSource}
        style={styles.image}
        // lan4
        accessible={!decorative}
        accessibilityLabel={
          decorative ? undefined : `Hình ảnh của khóa học ${title}`
        }
        //--
        onLoadStart={() => setLoading(true)}
        onLoad={() => setLoading(false)}
        onError={() => {
          setLoading(false);
          setFailed(true);
        }}
      />
      {loading && <ActivityIndicator />}
      {/* lan3 */}
      {failed && <Text>Không thể tải hình ảnh</Text>}

      <Text style={styles.title}>{title}</Text>

      <Text>Giảng viên: {instructor}</Text>
    </View>
  );
}

export default function Ex3() {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Exercise 3 — Image Resilience</Text>

      <CourseCard
        title="React Native cơ bản"
        instructor="Nguyễn Văn A"
        image="local"
      />

      <CourseCard
        title="TypeScript cho Mobile"
        instructor="Trần Thị B"
        image="remote"
      />

      <CourseCard
        title="Lập trình di động"
        instructor="Lê Văn C"
        image="failed"
        decorative
      />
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

  card: {
    marginBottom: 20,
  },

  image: {
    width: "100%",
    height: 120,
  },

  title: {
    fontSize: 18,
    fontWeight: "bold",
    marginTop: 8,
  },
});
