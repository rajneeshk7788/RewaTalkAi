import React from 'react';
import { FlatList, Pressable, StyleSheet, Text, View } from 'react-native';
import { ScreenBackground, Avatar } from '../components';
import { colors, spacing, typography } from '../theme';
import { useNavigation } from '@react-navigation/native';
import type { NativeStackNavigationProp } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../types';

const DEMO_CHATS = [
  { id: '1', name: 'Sophia', lastMessage: 'That was fun! 💜', time: '2m', online: true },
  { id: '2', name: 'Emma', lastMessage: 'See you tomorrow?', time: '1h', online: false },
  { id: '3', name: 'Rewa AI', lastMessage: 'I missed our chat!', time: '3h', online: true },
];

export function MessagesScreen() {
  const navigation = useNavigation<NativeStackNavigationProp<RootStackParamList>>();
  return (
    <ScreenBackground>
      <Text style={styles.title}>Messages</Text>
      <FlatList
        data={DEMO_CHATS}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        renderItem={({ item }) => (
          <Pressable
            style={styles.row}
            onPress={() =>
              navigation.navigate('Chat', { userId: item.id, displayName: item.name })
            }
          >
            <Avatar name={item.name} online={item.online} />
            <View style={styles.content}>
              <View style={styles.rowTop}>
                <Text style={styles.name}>{item.name}</Text>
                <Text style={styles.time}>{item.time}</Text>
              </View>
              <Text style={styles.preview} numberOfLines={1}>
                {item.lastMessage}
              </Text>
            </View>
          </Pressable>
        )}
      />
    </ScreenBackground>
  );
}

const styles = StyleSheet.create({
  title: { ...typography.h2, padding: spacing.lg, paddingTop: spacing.xl },
  list: { paddingHorizontal: spacing.lg },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingVertical: spacing.md,
    borderBottomWidth: 1,
    borderBottomColor: colors.glassBorder,
    gap: spacing.md,
  },
  content: { flex: 1 },
  rowTop: { flexDirection: 'row', justifyContent: 'space-between' },
  name: { ...typography.h3, fontSize: 16 },
  time: { ...typography.small },
  preview: { ...typography.caption, marginTop: 4 },
});
