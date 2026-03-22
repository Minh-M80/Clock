import { StyleSheet, Text, View } from 'react-native';
import CircleCard from '../../components/CircleCard';
import PillButton from '../../components/PillButton';

export default function TimerScreen() {
  return (
    <View style={styles.container}>
      <CircleCard value="42:15:32" accentColor="#39cfd2" />
      <Text style={styles.subText}>46:00:00</Text>

      <View style={styles.plusWrap}>
        <View style={styles.plusButton}>
          <Text style={styles.plusText}>+</Text>
        </View>
      </View>

      <View style={styles.actions}>
        <PillButton title="Reset" color="#39cfd2" />
        <PillButton title="Start" color="#39cfd2" />
        <PillButton title="Pause" color="#39cfd2" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  subText: {
    marginTop: -8,
    marginBottom: 12,
    textAlign: 'center',
    fontSize: 22,
    color: '#cfcfcf',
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
    fontWeight: '700',
    color: '#fff',
  },
  actions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
});
