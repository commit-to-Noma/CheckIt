import { View, Button } from 'react-native';
import { useState } from 'react';
import LearnScreen from '../screens/LearnScreen';
import PracticeScreen from '../screens/PracticeScreen'; // keep this if you plan to use it

export default function Main() {
  const [mode, setMode] = useState<'learn' | null>(null);

  if (mode === 'learn') return <LearnScreen goBack={() => setMode(null)} />;

  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
      <Button title="Learn Mode" onPress={() => setMode('learn')} />
    </View>
  );
}