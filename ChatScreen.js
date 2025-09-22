import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function ChatScreen() {
  const [input, setInput] = useState('');
  const [messages, setMessages] = useState([]);

  const handleSendMessage = () => {
    if (!input.trim()) return;

    const message = { text: input, sender: 'user' };
    setMessages([...messages, message]);
    setInput('');

    // Simple chatbot reply
    let botResponse;
    if (input.toLowerCase().includes('hello')) {
      botResponse = 'Hi there! How are you?';
    } else if (input.toLowerCase().includes('how are you')) {
      botResponse = "I'm good, thanks! How about you?";
    } else {
      botResponse = "I didn't understand that. Can you please rephrase?";
    }

    const botMessage = { text: botResponse, sender: 'bot' };
    setTimeout(() => {
      setMessages(prev => [...prev, botMessage]);
    }, 500);
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={messages.length === 0 ? styles.centerContent : null}
        style={{ flex: 1 }}
      >
        {messages.length === 0 ? (
          <Text style={styles.placeholderText}>Start chatting with the bot!</Text>
        ) : (
          messages.map((message, index) => (
            <Text
              key={index}
              style={message.sender === 'user' ? styles.userMessage : styles.botMessage}
            >
              {message.text}
            </Text>
          ))
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={(text) => setInput(text)}
          placeholder="Type a message..."
        />
        <Button title="Send" onPress={handleSendMessage} />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
  centerContent: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  placeholderText: {
    fontSize: 18,
    color: '#888',
    textAlign: 'center',
  },
  userMessage: {
    color: 'blue',
    textAlign: 'right',
    marginVertical: 5,
    fontSize: 16,
  },
  botMessage: {
    color: 'green',
    textAlign: 'left',
    marginVertical: 5,
    fontSize: 16,
  },
  inputContainer: {
    flexDirection: 'row',
    padding: 10,
    borderTopWidth: 1,
    borderColor: '#ddd',
    alignItems: 'center',
  },
  input: {
    flex: 1,
    borderWidth: 1,
    borderColor: 'gray',
    borderRadius: 8,
    padding: 10,
    marginRight: 10,
  },
});