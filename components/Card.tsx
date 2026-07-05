import { Image } from "expo-image";
import { router } from "expo-router";
import { Pressable, StyleSheet, Text, View } from "react-native";

type CardProps = {
  id: number;
  judul: string;
  keterangan: string;
  gambar: any;
};

export default function Card({ id, judul, keterangan, gambar }: CardProps) {
  return (
    <Pressable
      onPress={() =>
        router.push({
          pathname: "/details/[id]",
          params: { id },
        })
      }
    >
      <View style={styles.panel}>
        <Image style={styles.image} source={gambar} contentFit="cover" />

        <View style={styles.textContainer}>
          <Text style={styles.textWhite}>{judul}</Text>

          <Text style={styles.textWhiteKecil}>{keterangan}</Text>
        </View>
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  panel: {
    backgroundColor: "#25292e",
    padding: 20,
    borderRadius: 16,
    marginBottom: 16,
    flexDirection: "row",
    alignItems: "center",
  },

  image: {
    width: 110,
    height: 100,
    borderRadius: 10,
    marginRight: 20,
  },

  textContainer: {
    flex: 1,
  },

  textWhite: {
    fontSize: 20,
    color: "#fff",
    fontWeight: "bold",
  },

  textWhiteKecil: {
    fontSize: 12,
    color: "#fff",
    marginTop: 6,
  },
});
