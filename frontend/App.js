import React, { useEffect, useMemo, useState } from 'react';
import { FlatList, Image, StyleSheet, Text, TextInput, View, NativeModules, Platform } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import Constants from 'expo-constants';

const SERVER_PORT = '5003';
const scriptURL = NativeModules.SourceCode?.scriptURL || '';
const hostMatch = scriptURL.match(/(?:exp|http|https):\/\/([^:\/]+)(?::\d+)?/);
const hostUri = Constants.expoConfig?.hostUri || '';
const hostFromExpo = hostUri ? hostUri.split(':')[0] : '';
const rawHost = hostFromExpo || hostMatch?.[1] || 'localhost';
const isLoopback = rawHost === 'localhost' || rawHost === '127.0.0.1';
const host = isLoopback ? (Platform.OS === 'android' ? '10.0.2.2' : 'localhost') : rawHost;
const BASE_URL = `http://${host}:${SERVER_PORT}`;

export default function App() {
  const [events, setEvents] = useState([]);
  const [query, setQuery] = useState('');

  useEffect(() => {
    fetch(`${BASE_URL}/events`).then((r) => r.json()).then(setEvents);
  }, []);

  const filtered = useMemo(() => events.filter((e) => e.title.toLowerCase().includes(query.toLowerCase())), [events, query]);

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.headerWrap}>
        <Text style={styles.header}>Ticket Booking</Text>
        <Text style={styles.subHeader}>Browse movies and events around you</Text>
      </View>

      <TextInput
        style={styles.search}
        placeholder="Search by movie or event"
        placeholderTextColor="#778CAA"
        value={query}
        onChangeText={setQuery}
      />

      <FlatList
        data={filtered}
        keyExtractor={(item) => String(item.id)}
        contentContainerStyle={styles.listContent}
        showsVerticalScrollIndicator={false}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Image source={{ uri: item.poster }} style={styles.poster} />
            <View style={styles.metaWrap}>
              <Text style={styles.title}>{item.title}</Text>
              <Text style={styles.meta}>Release</Text>
              <Text style={styles.date}>{item.release_date}</Text>
            </View>
          </View>
        )}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#EEF3FA' },
  headerWrap: { paddingHorizontal: 18, paddingTop: 10 },
  header: { fontSize: 30, fontWeight: '800', color: '#0B1B37' },
  subHeader: { fontSize: 14, color: '#5A6F91', marginTop: 2 },
  search: {
    marginHorizontal: 16,
    marginTop: 12,
    marginBottom: 8,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    paddingHorizontal: 14,
    paddingVertical: 11,
    fontSize: 15,
    color: '#1A2A47',
  },
  listContent: { paddingHorizontal: 16, paddingBottom: 22 },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    marginTop: 10,
    flexDirection: 'row',
    gap: 12,
    shadowColor: '#10203C',
    shadowOpacity: 0.08,
    shadowRadius: 10,
    shadowOffset: { width: 0, height: 4 },
    elevation: 3,
  },
  poster: { width: 72, height: 102, borderRadius: 12, backgroundColor: '#DDE7F6' },
  metaWrap: { flex: 1, justifyContent: 'center' },
  title: { fontSize: 16, fontWeight: '700', color: '#10213E' },
  meta: { marginTop: 6, color: '#6A7F9F', fontSize: 12 },
  date: { marginTop: 2, color: '#26446F', fontWeight: '700' },
});


