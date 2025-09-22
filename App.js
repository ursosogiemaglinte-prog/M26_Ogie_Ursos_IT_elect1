import React, { useState } from 'react';
import { View, Button, StyleSheet } from 'react-native';
import ChatScreen from './ChatScreen';
import CommentSection from './CommentSection';

export default function App() {
  const [activeScreen, setActiveScreen] = useState('chat');

  return (
    <View style={styles.container}>
      {/* Navigation Bar */}
      <View style={styles.navBar}>
        <Button title="Chatbot" onPress={() => setActiveScreen('chat')} />
        <Button title="Comments" onPress={() => setActiveScreen('comments')} />
      </View>

      {/* Display the Active Screen */}
      <View style={{ flex: 1 }}>
        {activeScreen === 'chat' ? <ChatScreen /> : <CommentSection />}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  navBar: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    backgroundColor: '#ddd',
    padding: 10,
  },
});
