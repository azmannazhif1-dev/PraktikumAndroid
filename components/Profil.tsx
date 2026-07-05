import { Image } from "expo-image";
import { StyleSheet, Text, View } from "react-native";

const profileImage = require("@/assets/images/snappy.png");

export default function Profil() {
  return (
    <View style={styles.profil}>
      <Image source={profileImage} style={styles.gambarProfil} />

      <View style={styles.teksKontainer}>
        <Text style={styles.teksTebal}>Azman Nazhif</Text>
        <Text>azman@email.com</Text>
        <Text>+6281234567890</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  profil: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: "#ffffff",
    padding: 16,
    borderRadius: 12,
    margin: 16,
  },

  gambarProfil: {
    width: 80,
    height: 80,
    borderRadius: 40,
    marginRight: 16,
  },

  teksKontainer: {
    flex: 1,
  },

  teksTebal: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 4,
  },
});
