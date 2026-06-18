import { View, Text, StyleSheet } from "react-native";

export default function DetailsScreen({ route }) {
  const { university } = route.params;

  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        {university.university}
      </Text>

      <Text style={styles.country}>
        {university.country}
      </Text>

      <Text style={styles.description}>
        {university.description}
      </Text>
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
  },

  country: {
    fontSize: 18,
    marginVertical: 10,
  },

  description: {
    fontSize: 16,
  },
});