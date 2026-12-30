import { useState } from 'react';
import { StatusBar, StyleSheet } from 'react-native';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import NotesListScreen from './src/screens/NotesListScreen';
import NoteDetailScreen from './src/screens/NoteDetailScreen';
import NoteFormScreen from './src/screens/NoteFormScreen';

const INITIAL_NOTES = [
  { id: '1', title: 'Mua sách', content: 'Mua giáo trình React Native ở hiệu sách.' },
  { id: '2', title: 'Lịch học', content: 'Thứ Ba: Lập trình trên các thiết bị di động.' },
];

export default function App() {
  const [notes, setNotes] = useState(INITIAL_NOTES);
  const [screen, setScreen] = useState('list'); // 'list' | 'detail' | 'form'
  const [selectedId, setSelectedId] = useState(null);

  const selectedNote = notes.find((n) => n.id === selectedId);

  const openNote = (id) => {
  setSelectedId(id);
  setScreen('detail');
  };

  const goList = () => {
  setScreen('list');
  setSelectedId(null);
  };

  const startAdd = () => {
  setSelectedId(null);
  setScreen('form');
  };

  const startEdit = () => {
  setScreen('form');
  };

  const saveNote = ({ title, content }) => {
  if (selectedId) {
    // đang SỬA: thay đúng ghi chú có id trùng, giữ nguyên các ghi chú khác
    const updated = notes.map((n) =>
      n.id === selectedId ? { ...n, title, content } : n
    );
    setNotes(updated);
  } else {
    // đang THÊM: tạo ghi chú mới đặt lên đầu danh sách
    const newNote = { id: Date.now().toString(), title, content };
    setNotes([newNote, ...notes]);
  }
  goList();
  };

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <StatusBar barStyle="dark-content" />

        {screen === 'list' && (
          <NotesListScreen notes={notes} onOpen={openNote} onAdd={startAdd} />
        )}

        {screen === 'detail' && selectedNote && (
          <NoteDetailScreen note={selectedNote} onBack={goList} onEdit={startEdit} />
        )}

        {screen === 'form' && (
          <NoteFormScreen
            key={selectedId || 'new'}
            note={selectedNote}
            onSave={saveNote}
            onCancel={() => setScreen(selectedId ? 'detail' : 'list')}
          />
        )}
      </SafeAreaView>
    </SafeAreaProvider>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F6F4EE' },
});