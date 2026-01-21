import { Button, ScrollView, StyleSheet, Text, View } from 'react-native';

type LearnScreenProps = {
  goBack: () => void;
};

type ExampleProps = {
  question: string;
  steps: string[];
  solution: string;
};

function ExampleSection({ question, steps, solution }: ExampleProps) {
  return (
    <View style={styles.card}>
      <Text style={styles.question}>{question}</Text>
      {steps && steps.map((step, idx) => (
        <Text key={idx} style={styles.step}>• {step}</Text>
      ))}
      <Text style={styles.solution}>Solution: {solution}</Text>
    </View>
  );
}

export default function LearnScreen({ goBack }: LearnScreenProps) {
  const examples = [
    {
      question: 'What is 2 + 2?',
      steps: ['Start with 2', 'Add 2 more', 'Count the total'],
      solution: '4',
    },
    {
      question: 'What is 10 - 3?',
      steps: ['Start with 10', 'Remove 3', 'Count what remains'],
      solution: '7',
    },
  ];

  return (
    <ScrollView style={styles.container}>
      <View style={styles.content}>
        {examples.map((example, idx) => (
          <ExampleSection
            key={idx}
            question={example.question}
            steps={example.steps}
            solution={example.solution}
          />
        ))}
        <Button title="Go Back" onPress={goBack} />
      </View>
    </ScrollView>
  );
}


const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f5f5f5',
  },
  content: {
    padding: 16,
  },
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
