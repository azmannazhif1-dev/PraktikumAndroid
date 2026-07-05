import { Image } from "expo-image";
import { useLocalSearchParams } from "expo-router";
import { StyleSheet, Text, View } from "react-native";

const dataCard = require("@/assets/dataCard.json");

const LocalImage1 = require("@/assets/images/08.jpeg");
const LocalImage2 = require("@/assets/images/03.jpg");

export default function Detail() {
  const { id } = useLocalSearchParams();

  const data = dataCard.posts.find((item: any) => item.id.toString() === id);

  if (!data) {
    return (
      <View style={styles.container}>
        <Text>Data tidak ditemukan.</Text>
      </View>
    );
  }

  const gambar = data.id === 1 ? LocalImage1 : LocalImage2;

  return (
    <View style={styles.container}>
      <Image source={gambar} style={styles.image} contentFit="cover" />

      <Text style={styles.judul}>{data.judul}</Text>

      <Text style={styles.keterangan}>{data.keterangan}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    backgroundColor: "#f5f5f5",
  },

  image: {
    width: "100%",
    height: 250,
    borderRadius: 16,
    marginBottom: 20,
  },

  judul: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 10,
  },

  keterangan: {
    fontSize: 16,
    lineHeight: 24,
    color: "#444",
  },
});
