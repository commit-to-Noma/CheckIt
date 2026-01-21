console.log("CHECKIT APP LOADED");

import { Text, View, TextInput, TouchableOpacity, StyleSheet } from 'react-native';
import { useState } from 'react';

export default function App() {
  const [userStep, setUserStep] = useState('');
  const [feedback, setFeedback] = useState('');
  const [isCorrect, setIsCorrect] = useState(null);

  // Hard-coded equation and correct step (V1)
  const equation = '2x + 3 = 11';
  const correctStep = '2x = 8';
  const hint = 'Hint: Subtract 3 from both sides';

  const checkStep = () => {
    if (userStep.trim() === correctStep) {
      setIsCorrect(true);
      setFeedback('Correct! ✅');
    } else {
      setIsCorrect(false);
      setFeedback(hint);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>CheckIt</Text>

      <Text style={styles.equation}>Solve: {equation}</Text>

      <TextInput
        style={styles.input}
        placeholder="Enter your next step"
        value={userStep}
        onChangeText={setUserStep}
      />

      <TouchableOpacity style={styles.button} onPress={checkStep}>
        <Text style={styles.buttonText}>CheckIt</Text>
      </TouchableOpacity>

      {feedback !== '' && (
        <Text style={isCorrect ? styles.correct : styles.hint}>
          {feedback}
        </Text>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 24,
    backgroundColor: '#FFFFFF',
  },
  title: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#28A745', // green brand
    textAlign: 'center',
    marginBottom: 20,
  },
  equation: {
    fontSize: 20,
    textAlign: 'center',
    marginBottom: 16,
  },
  input: {
    borderWidth: 1,
    borderColor: '#ccc',
    padding: 12,
    borderRadius: 8,
    marginBottom: 12,
  },
  button: {
    backgroundColor: '#28A745',
    padding: 14,
    borderRadius: 8,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontSize: 18,
    fontWeight: 'bold',
  },
  correct: {
    marginTop: 16,
    color: '#28A745',
    fontSize: 16,
    textAlign: 'center',
  },
  hint: {
    marginTop: 16,
    color: '#E76F51',
    fontSize: 16,
    textAlign: 'center',
  },
});
