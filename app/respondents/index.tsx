import { View, Text, StyleSheet } from 'react-native';

export default function RespondentsList() {
  return (
    <View style={styles.container}>
      <Text style={styles.text}>Respondents List (Phase 2)</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, justifyContent: 'center', alignItems: 'center', backgroundColor: '#121212' },
  text: { color: '#fff', fontSize: 18 }
});
