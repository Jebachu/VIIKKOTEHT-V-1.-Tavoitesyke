import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [age, setAge] = useState<string>('');
  const [lower, setLower] = useState<number>(0);
  const [upper, setUpper] = useState<number>(0);

  const calculateHeartRate = (value: string) => {
    setAge(value);

    if (value === '') {
      setLower(0);
      setUpper(0);
      return;
    }

    const parsedAge = Number(value);

    if (isNaN(parsedAge) || parsedAge <= 0) {
      setLower(0);
      setUpper(0);
      return;
    }

    const maxHr = 220 - parsedAge;
    setLower(maxHr * 0.65);
    setUpper(maxHr * 0.85);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Heart Rate Limits Calculator</Text>

      <Text style={styles.label}>Enter your age:</Text>

      <TextInput
        style={styles.input}
        keyboardType="numeric"
        value={age}
        onChangeText={calculateHeartRate}
    />

    <Text style={styles.result}>
      Lower limit: {lower.toFixed(2)} bpm
      </Text>
    <Text style={styles.result}>
      Upper limit: {upper.toFixed(2)} bpm
      </Text>

    <StatusBar style="auto" />
  </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
  },
  label: {
    fontSize: 16,
    marginBottom: 5,
  },
  input: {
    borderWidth: 1,
    width: '80%',
    padding: 10,
    marginBottom: 20,
  },
  result: {
    fontSize: 18,
    marginTop: 5,
  },
});
