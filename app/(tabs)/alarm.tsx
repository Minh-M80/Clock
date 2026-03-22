import { StyleSheet, Switch, Text, View } from 'react-native';
import PillButton from '../../components/PillButton';

function AlarmRow({
  time,
  label,
  enabled,
}: {
  time: string;
  label: string;
  enabled: boolean;
}) {
  return (
    <View style={styles.row}>
      <View>
        <Text style={styles.time}>{time}</Text>
        <Text style={styles.label}>{label}</Text>
      </View>
      <Switch value={enabled} />
    </View>
  );
}

export default function AlarmScreen() {
  return (
    <View style={styles.container}>
      <AlarmRow time="07:00" label="Wake Up" enabled />
      <AlarmRow time="07:15" label="Now really wake up" enabled />
      <AlarmRow time="08:00" label="Never mind..." enabled={false} />

      <View style={styles.footer}>
        <PillButton title="Add Alarm" color="#4d7cff" />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    paddingTop: 8,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 28,
  },
  time: {
    fontSize: 34,
    fontWeight: '700',
    color: '#111',
  },
  label: {
    marginTop: 4,
    fontSize: 12,
    color: '#666',
  },
  footer: {
    marginTop: 'auto',
    alignItems: 'center',
    paddingBottom: 12,
  },
});
