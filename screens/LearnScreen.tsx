import { View, Text, StyleSheet } from 'react-native';

type ExampleProps = {
  question: string;
  steps: string[];
  solution: string;
};

export default function ExampleSection({ question, steps, solution }: ExampleProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.question}>{question}</Text>
      {steps.map((step, idx) => (
        <Text key={idx} style={styles.step}>• {step}</Text>
      ))}
      <Text style={styles.solution}>Solution: {solution}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff3e6',
    padding: 16,
    borderRadius: 12,
    marginBottom: 16,
    shadowColor: '#000',
    shadowOpacity: 0.05,
    shadowRadius: 4,
    elevation: 2,
  },
  question: {
    fontSize: 17,
    fontWeight: '600',
    marginBottom: 8,
  },
  step: {
    fontSize: 16,
    lineHeight: 22,
  },
  solution: {
    marginTop: 8,
    fontSize: 16,
    fontWeight: 'bold',
    color: '#28A745',
  },
});
