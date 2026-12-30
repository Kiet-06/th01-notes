import { useState } from 'react';
import { Pressable, StyleSheet, Text, TextInput, View } from 'react-native';

// note = undefined  → đang THÊM ghi chú mới
// note = {...}      → đang SỬA ghi chú đó
export default function NoteFormScreen({ note, onSave, onCancel }) {
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');
  const [error, setError] = useState('');

  const handleSave = () => {
  if (!title.trim() || !content.trim()) {
    setError('Vui lòng nhập tiêu đề và nội dung');
    return;
  }
  setError('');
  onSave({ title: title.trim(), content: content.trim() });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>{note ? 'Sửa ghi chú' : 'Ghi chú mới'}</Text>

      <TextInput
        style={styles.input}
        placeholder="Tiêu đề"
        value={title}
        onChangeText={setTitle}
      />
      <TextInput
        style={[styles.input, styles.multiline]}
        placeholder="Nội dung"
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
      />

      {error ? <Text style={styles.error}>{error}</Text> : null}

      <View style={styles.row}>
        <Pressable style={styles.cancel} onPress={onCancel}>
          <Text style={styles.cancelText}>Hủy</Text>
        </Pressable>
        <Pressable style={styles.save} onPress={handleSave}>
          <Text style={styles.saveText}>Lưu</Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20 },
  heading: { fontSize: 26, fontWeight: '800', color: '#1F2A27', marginBottom: 18 },
  input: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    borderWidth: 1.5,
    borderColor: '#D9DDD7',
    paddingHorizontal: 14,
    paddingVertical: 12,
    fontSize: 16,
    marginBottom: 14,
  },
  multiline: { minHeight: 160 },
  error: { color: '#C9382B', fontWeight: '700', marginBottom: 12 },
  row: { flexDirection: 'row', gap: 12, marginTop: 6 },
  cancel: {
    flex: 1,
    borderWidth: 2,
    borderColor: '#D9DDD7',
    borderRadius: 14,
    paddingVertical: 13,
    alignItems: 'center',
  },
  cancelText: { fontWeight: '800', color: '#5E6B67', fontSize: 16 },
  save: { flex: 2, backgroundColor: '#2F6F5E', borderRadius: 14, paddingVertical: 13, alignItems: 'center' },
  saveText: { fontWeight: '800', color: '#FFFFFF', fontSize: 16 },
});