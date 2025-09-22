import React, { useState } from 'react';
import { View, Text, TextInput, Button, StyleSheet, ScrollView } from 'react-native';

export default function CommentSection() {
  const [input, setInput] = useState('');
  const [comments, setComments] = useState([]);

  const handleAddComment = () => {
    if (!input.trim()) return;

    const newComment = { text: input, user: 'User' };
    setComments([...comments, newComment]);
    setInput('');
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={comments.length === 0 ? styles.centerContent : null}
        style={{ flex: 1 }}
      >
        {comments.length === 0 ? (
          <Text style={styles.placeholderText}>No comments yet. Be the first!</Text>
        ) : (
          comments.map((comment, index) => (
            <View key={index} style={styles.commentBox}>
              <Text style={styles.username}>{comment.user}:</Text>
              <Text style={styles.commentText}>{comment.text}</Text>
            </View>
          ))
        )}
      </ScrollView>

      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={input}
          onChangeText={(text) => setInput(text)}
          placeholder="Add a comment..."
        />
        <Button title="Post" onPress={handleAddComment} />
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
  commentBox: {
    flexDirection: 'row',
    backgroundColor: '#f1f1f1',
    padding: 10,
    borderRadius: 8,
    marginBottom: 8,
  },
  username: {
    fontWeight: 'bold',
    marginRight: 5,
    color: '#333',
  },
  commentText: {
    flex: 1,
    color: '#555',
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