import { Pressable, StyleSheet, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import CircleCard from '../../components/CircleCard';

function IconButton({
  icon,
  color,
}: {
  icon: React.ComponentProps<typeof Ionicons>['name'];
  color: string;
}) {
  return (
    <Pressable style={[styles.actionButton, { backgroundColor: color }]}>
      <Ionicons name={icon} size={16} color="#fff" />
    </Pressable>
  );
}

function StopButton() {
  return (
    <Pressable style={styles.actionButton}>
      <View style={styles.stopSquare} />
    </Pressable>
  );
}

export default function TimerScreen() {
  return (
    <View style={styles.container}>
      <CircleCard value="42:15:32" accentColor="#39cfd2" />
      <Text style={styles.subText}>45:00:00</Text>

      <View style={styles.plusWrap}>
        <View style={styles.plusButton}>
          <Text style={styles.plusText}>+</Text>
        </View>
      </View>

      <View style={styles.actions} >
        <StopButton />
        <IconButton icon="play" color="#39cfd2" />
        <IconButton icon="pause" color="#39cfd2" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  subText: {
    textAlign: 'center',
    color: '#cfcfcf',
    fontSize: 22,
    marginTop: -8,
    marginBottom: 12,
  },
  plusWrap: {
    alignItems: 'center',
    marginBottom: 16,
  },
  plusButton: {
    width: 54,
    height: 54,
    borderRadius: 999,
    backgroundColor: '#39cfd2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  plusText: {
    fontSize: 28,
    color: '#fff',
    fontWeight: '700',
  },
  actions: {
    marginTop: 'auto',
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingBottom: 12,
  },
  actionButton: {
    width: 56,
    height: 32,
    borderRadius: 999,
    backgroundColor: '#39cfd2',
    justifyContent: 'center',
    alignItems: 'center',
  },
  stopSquare: {
    width: 12,
    height: 12,
    backgroundColor: '#39cfd2',
    borderWidth: 2,
    borderColor: '#fff',
    borderRadius: 2,
  },
});
