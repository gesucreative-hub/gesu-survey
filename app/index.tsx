import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { useRouter } from 'expo-router';
import { Users, FileText } from 'lucide-react-native';

export default function Dashboard() {
  const router = useRouter();

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Welcome to GesuSurvey</Text>
      <Text style={styles.subtitle}>Field Survey & Interview Assistant</Text>

      <View style={styles.menuContainer}>
        <TouchableOpacity 
          style={styles.menuCard} 
          onPress={() => router.push('/respondents')}
        >
          <Users color="#fff" size={32} />
          <Text style={styles.menuCardText}>Respondents</Text>
        </TouchableOpacity>

        <TouchableOpacity 
          style={styles.menuCard} 
          onPress={() => router.push('/templates')}
        >
          <FileText color="#fff" size={32} />
          <Text style={styles.menuCardText}>Templates</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 24,
    backgroundColor: '#121212',
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 16,
    color: '#a0a0a0',
    marginBottom: 32,
  },
  menuContainer: {
    flexDirection: 'row',
    gap: 16,
    flexWrap: 'wrap',
  },
  menuCard: {
    backgroundColor: '#262626',
    borderRadius: 16,
    padding: 24,
    flex: 1,
    minWidth: '45%',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    borderColor: '#333',
  },
  menuCardText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: '600',
    marginTop: 12,
  },
});
