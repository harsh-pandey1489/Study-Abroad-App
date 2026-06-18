import { View, FlatList } from "react-native";
import UniversityCard from "../components/UniversityCard";
import { universities } from "../data/universities";

export default function HomeScreen({ navigation }) {
  return (
    <View style={{ flex: 1, padding: 15 }}>
      <FlatList
        data={universities}
        keyExtractor={(item) => item.id.toString()}
        renderItem={({ item }) => (
          <UniversityCard
            item={item}
            onPress={() =>
              navigation.navigate("Details", {
                university: item,
              })
            }
          />
        )}
      />
    </View>
  );
}