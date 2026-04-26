import { View, Text, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';

export default function InterviewSession() {
  const { respondentId, templateId } = useLocalSearchParams();
  
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Interview Session (Phase 3)</Text>
      <Text style={styles.text}>Respondent: {respondentId}</Text>
      <Text style={styles.text}>Template: {templateId}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' },
  text: { color: '#fff', fontSize: 18, marginVertical: 4 }
});
