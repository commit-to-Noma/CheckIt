import { useState } from 'react';
import { Button, View } from 'react-native';
import LearnScreen from '../../screens/LearnScreen';

export default function Main() {
  const [mode, setMode] = useState<'learn' | null>(null);

  if (mode === 'learn') return <LearnScreen goBack={() => setMode(null)} />;

  return (
    <View style={{ flex:1, justifyContent:'center', alignItems:'center' }}>
      <Button title="Learn Mode" onPress={() => setMode('learn')} />
    </View>
  );
}