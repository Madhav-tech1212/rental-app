import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Button, Alert } from 'react-native';
import { useState, useEffect } from 'react';
import * as Updates from 'expo-updates';

export default function App() {
  const [count, setCount] = useState(0);
  const [updateStatus, setUpdateStatus] = useState('Checking...');

  useEffect(() => {
    checkForUpdates();
  }, []);

  const checkForUpdates = async () => {
    try {
      const update = await Updates.checkForUpdateAsync();
      if (update.isAvailable) {
        setUpdateStatus('Update found! Downloading...');
        await Updates.fetchUpdateAsync();
        Alert.alert(
          'Update Ready',
          'Restart now?',
          [
            { text: 'Later', style: 'cancel' },
            { text: 'Restart', onPress: async () => await Updates.reloadAsync() }
          ]
        );
        setUpdateStatus('Update ready - restart to apply');
      } else {
        setUpdateStatus('App is up to date ✓');
      }
    } catch (e) {
      setUpdateStatus('No updates available');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Rental App v1.0</Text>
      <Text style={styles.title}>SL Rental Buildings</Text>
      
      <View style={styles.updateSection}>
        <Text style={styles.updateText}>{updateStatus}</Text>
        <Button title="Check for Updates" onPress={checkForUpdates} />
      </View>
      
      <View style={styles.section}>
        <Text style={styles.count}>Count: {count}</Text>
        <Button title="Increase" onPress={() => setCount(count + 1)} />
        <View style={styles.spacer} />
        <Button title="Decrease" onPress={() => setCount(count - 1)} />
      </View>

      <StatusBar style="auto" />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 30,
  },
  updateSection: {
    marginVertical: 20,
    alignItems: 'center',
    padding: 15,
    backgroundColor: '#f0f0f0',
    borderRadius: 8,
  },
  updateText: {
    marginBottom: 10,
    color: '#333',
  },
  section: {
    marginVertical: 20,
    alignItems: 'center',
  },
  count: {
    fontSize: 24,
    fontWeight: '600',
    marginBottom: 15,
  },
  spacer: {
    height: 10,
  },
});