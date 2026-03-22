import { StyleSheet, View } from 'react-native';
import CircleCard from '../../components/CircleCard';
import InfoRow from '../../components/InfoRow';
import PillButton from '../../components/PillButton';

export default function ClockScreen() {
  return (
    <View style={styles.container}>
      <CircleCard
        value="11:43"
        label="Thursday 6 October"
        accentColor="#ff4d7e"
      />

      <View style={styles.list}>
        <InfoRow left="Dakar" right="10:43" />
        <InfoRow left="Tokyo" right="19:43" />
        <InfoRow left="Queensland" right="20:43" />
        <InfoRow left="Barcelona" right="12:43" />
      </View>

      <View style={styles.footer}>
        <PillButton title="Set Clock" color="#ff4d7e" />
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
  },
  footer: {
    marginTop: "auto",
    alignItems: 'center',
    paddingBottom: 12,
  },
});
