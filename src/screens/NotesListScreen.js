import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import NoteCard from '../components/NoteCard';

export default function NotesListScreen({ notes, onOpen, onAdd }) {
  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Ghi chú của tôi</Text>

      <FlatList
        data={notes}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <NoteCard note={item} onPress={onOpen} />}
        contentContainerStyle={styles.list}
        ItemSeparatorComponent={() => <View style={{ height: 12 }} />}
        ListEmptyComponent={<Text style={styles.empty}>Chưa có ghi chú nào</Text>}
      />

      <Pressable style={styles.fab} onPress={onAdd}>
        <Text style={styles.fabText}>+</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1 },
  heading: { fontSize: 28, fontWeight: '800', color: '#1F2A27', padding: 20, paddingBottom: 8 },
  list: { padding: 20, paddingTop: 8, paddingBottom: 100 },
  empty: { textAlign: 'center', color: '#8A9591', marginTop: 40, fontSize: 15 },
  fab: {
    position: 'absolute',
    right: 24,
    bottom: 28,
    width: 60,
    height: 60,
    borderRadius: 30,
    backgroundColor: '#2F6F5E',
    alignItems: 'center',
    justifyContent: 'center',
    elevation: 5,
  },
  fabText: { color: '#FFFFFF', fontSize: 32, marginTop: -3 },
});