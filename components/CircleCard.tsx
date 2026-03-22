import { StyleSheet, Text, View } from 'react-native';

type Props = {
  value: string;
  label?: string;
  accentColor: string;
};

export default function CircleCard({ value, label, accentColor }: Props) {
  return (
    <View style={[styles.outer, { borderColor: accentColor }]}>
      <View style={styles.middle}>
        <View style={styles.inner}>
          <Text style={styles.value}>{value}</Text>
          {label ? <Text style={styles.label}>{label}</Text> : null}
        </View>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  outer: {
    width: 210,
    height: 210,
    borderWidth: 10,
    borderRadius: 999,
    justifyContent: 'center',
    alignItems: 'center',
    alignSelf: 'center',
    marginBottom: 24,
  },
  middle: {
    width: 176,
    height: 176,
    borderWidth: 6,
    borderRadius: 999,
    borderColor: '#efefef',
    justifyContent: 'center',
    alignItems: 'center',
  },
  inner: {
    width: 138,
    height: 138,
    borderRadius: 999,
    backgroundColor: '#fff',
    justifyContent: 'center',
    alignItems: 'center',
    elevation: 3,
  },
  value: {
    fontSize: 28,
    fontWeight: '700',
    color: '#111',
  },
  label: {
    marginTop: 4,
    fontSize: 12,
    color: '#666',
  },
});
