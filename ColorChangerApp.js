import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';

export default function ColorChangerApp() {
  const [bgColor, setBgColor] = useState('#ffffff');

  return (
    <View style={[styles.container, { backgroundColor: bgColor }]}>
      <View style={styles.buttonContainer}>
        <Button title="White" onPress={() => setBgColor('#ffffff')} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Light Blue" onPress={() => setBgColor('#add8e6')} />
      </View>
      <View style={styles.buttonContainer}>
        <Button title="Light Green" onPress={() => setBgColor('#90ee90')} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  buttonContainer: {
    marginVertical: 10,
    width: 150,
  },
});