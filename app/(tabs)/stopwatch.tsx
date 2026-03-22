import { Pressable, StyleSheet, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CircleCard from '../../components/CircleCard';
import InfoRow from '../../components/InfoRow';

function IconButton({
  icon,
  color,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
}) {
  return (
    <Pressable style={[styles.orangeButton, { backgroundColor: color }]}>
      <Ionicons name={icon} size={16} color="#fff" />
    </Pressable>
  );
}

function StopButton() {
  return (
    <Pressable style={styles.orangeButton}>
      <View style={styles.stopSquare} />
    </Pressable>
  );
}

export default function StopwatchScreen() {
  return (
    <View style={styles.container}>
      <CircleCard value="00:15:00" accentColor="#ff8a00" />

      <View style={styles.list}>
        <InfoRow left="Lap 1" right="14:50" />
        <InfoRow left="Lap 2" right="13:03" />
        <InfoRow left="Lap 3" right="15:00" />
      </View>

      <View style={styles.actions}>
        <StopButton />
        <IconButton icon="play" color="#ff8a00" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  list: {
    marginTop: 8,
    marginBottom: 20,
  },
  actions: {
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 12,
  },
  orangeButton: {
    width: 56,
    height: 32,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#ff8a00',
  },
  stopSquare: {
    width: 12,
    height: 12,
    backgroundColor: '#ff8a00',
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 2,
  },
});
