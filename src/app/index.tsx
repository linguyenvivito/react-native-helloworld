
import { Text, View, StyleSheet, Button, TextInput, Switch } from 'react-native';
import { useState } from 'react';

export default function HomeScreen() {
  const [food, setFood] = useState("");

  return (
    <View style={styles.container}>
      <TextInput style={{ height: 40, borderColor: 'gray', borderWidth: 1, width: '80%', marginBottom: 20 }} placeholder="Type something..." onChangeText={value => setFood(value)} />
      <Text style={{ fontSize: 50, marginBottom: 20 }}>
        {food == "Pizza" ? "🍕" : ""}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  }
});
