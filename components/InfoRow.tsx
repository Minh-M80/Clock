import { StyleSheet, Text, View } from 'react-native';

type Props = {
  left: string;
  right: string;
};

export default function InfoRow({ left, right }: Props) {
  return (
    <View style={styles.row}>
      <Text style={styles.left}>{left}</Text>
      <Text style={styles.right}>{right}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  left: {
    fontSize: 14,
    color: '#222',
  },
  right: {
    fontSize: 14,
    color: '#666',
  },
});
