import Card from "@/components/Card";
import { FlatList, StyleSheet, View } from "react-native";

const dataCard = require("@/assets/dataCard.json");

const LocalImage1 = require("@/assets/images/08.jpeg");
const LocalImage2 = require("@/assets/images/03.jpg");

export default function Index() {
  return (
    <View style={styles.container}>
      <FlatList data={dataCard.posts} keyExtractor={(item) => item.id.toString()} renderItem={({ item }) => <Card id={item.id} judul={item.judul} keterangan={item.keterangan} gambar={item.id === 1 ? LocalImage1 : LocalImage2} />} />
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    padding: 20,
  },

  panel: {
    backgroundColor: "#25292e",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },

  text: {
    fontSize: 24,
    color: "#fdfcfc",
  },

  textWhite: {
    fontSize: 20,
    color: "#fff",
  },

  image: {
    width: 110,
    height: 100,
    borderRadius: 2,
    marginEnd: 24,
  },

  textWhiteKecil: {
    fontSize: 12,
    color: "#fff",
  },
});
