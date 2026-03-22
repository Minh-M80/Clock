import { StyleSheet, View } from 'react-native';
import CircleCard from '../../components/CircleCard';
import InfoRow from '../../components/InfoRow';
import PillButton from '../../components/PillButton';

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
        <PillButton title="Reset" color="#ff8a00" />
        <PillButton title="Start" color="#ff8a00" />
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
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});
