import { Image } from "expo-image";
import { useEffect, useState } from "react";
import { ActivityIndicator, FlatList, StyleSheet, Text, View } from "react-native";

import { GetUsers } from "../api/GetUsers";

export default function Users() {
  const [restaurants, setRestaurants] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadRestaurant = async () => {
      const response = await GetUsers;

      if (response) {
        setRestaurants(response.data.restaurants);
      }

      setLoading(false);
    };

    loadRestaurant();
  }, []);

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
      </View>
    );
  }

  return (
    <FlatList
      data={restaurants}
      keyExtractor={(item) => item.id}
      contentContainerStyle={styles.container}
      renderItem={({ item }) => (
        <View style={styles.card}>
          <Image
            source={{
              uri: `https://restaurant-api.dicoding.dev/images/small/${item.pictureId}`,
            }}
            style={styles.image}
            contentFit="cover"
          />

          <View style={styles.info}>
            <Text style={styles.name}>{item.name}</Text>

            <Text style={styles.city}>📍 {item.city}</Text>

            <Text style={styles.rating}>⭐ {item.rating}</Text>
          </View>
        </View>
      )}
    />
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 16,
  },

  loading: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    flexDirection: "row",
    backgroundColor: "#25292e",
    borderRadius: 12,
    padding: 16,
    marginBottom: 16,
    alignItems: "center",
  },

  image: {
    width: 80,
    height: 80,
    borderRadius: 10,
    marginRight: 16,
  },

  info: {
    flex: 1,
  },

  name: {
    fontSize: 18,
    fontWeight: "bold",
    color: "#fff",
  },

  city: {
    marginTop: 6,
    fontSize: 14,
    color: "#ddd",
  },

  rating: {
    marginTop: 4,
    fontSize: 14,
    color: "#FFD700",
  },
});
