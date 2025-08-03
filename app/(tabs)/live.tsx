import React, { useEffect, useState } from 'react';
import { Button, Image, StyleSheet, Text, View } from 'react-native';

export default function LiveSessionScreen() {
  const [seconds, setSeconds] = useState(0);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    let interval: any;
    if (isRunning) {
      interval = setInterval(() => {
        setSeconds((prev) => prev + 1);
      }, 1000);
    } else if (!isRunning && interval) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isRunning]);

  const toggleTimer = () => {
    setIsRunning(!isRunning);
  };

  return (
    <View style={styles.container}>
      <View style={styles.profileContainer}>
        <Image
          source={{
            uri: 'https://as1.ftcdn.net/v2/jpg/02/12/73/60/1000_F_212736030_HVZbmiDtKI8KCfQPQHICi5XTUHtcVxGc.jpg',
          }}
          style={styles.profileImage}
        />
        <Text style={styles.trainerName}>Alaa Adel</Text>
        <Text style={styles.trainerInfo}>Certified Fitness Trainer</Text>
      </View>

      <Text style={styles.timerText}>⏱️ Timer: {seconds}s</Text>
      <View style={styles.buttonWrapper}>
        <Button title={isRunning ? 'Pause' : 'Start'} onPress={toggleTimer} />
      </View>

      <View style={styles.messagesContainer}>
        <Text style={styles.message}>💬 "Keep going! You're doing great!"</Text>
        <Text style={styles.message}>💬 "10 seconds left on this set!"</Text>
        <Text style={styles.message}>💬 "Remember to stay hydrated!"</Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    backgroundColor: '#fff',
    flex: 1,
  },
  timerText: {
    fontSize: 24,
    fontWeight: 'bold',
    marginTop: 10,
    marginBottom: 10,
    alignSelf: 'center',
  },
  buttonWrapper: {
    alignSelf: 'center',
    marginBottom: 20,
  },
  profileContainer: {
    alignItems: 'center',
    marginBottom: 20,
  },
  profileImage: {
    width: 100,
    height: 100,
    borderRadius: 50,
    marginBottom: 10,
  },
  trainerName: {
    fontSize: 20,
    fontWeight: 'bold',
  },
  trainerInfo: {
    fontSize: 16,
    color: 'gray',
  },
  messagesContainer: {
    backgroundColor: '#f2f2f2',
    borderRadius: 10,
    padding: 15,
  },
  message: {
    fontSize: 16,
    marginBottom: 10,
  },
});
