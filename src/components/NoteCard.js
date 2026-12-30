import { Pressable, StyleSheet, Text } from 'react-native';

export default function NoteCard({ note, onPress }) {
  return (
    <Pressable style={styles.card} onPress={() => onPress(note.id)}>
      <Text style={styles.title} numberOfLines={1}>
        {note.title}
      </Text>
      <Text style={styles.content} numberOfLines={2}>
        {note.content}
      </Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    borderLeftWidth: 5,
    borderLeftColor: '#2F6F5E',
  },
  title: { fontSize: 17, fontWeight: '700', color: '#1F2A27' },
  content: { fontSize: 14, color: '#5E6B67', marginTop: 4 },
});