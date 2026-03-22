import { Pressable, StyleSheet, Text } from 'react-native';

type Props = {
  title: string;
  color: string;
};

export default function PillButton({ title, color }: Props) {
  return (
    <Pressable style={[styles.button, { backgroundColor: color }]}>
      <Text style={styles.text}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    minWidth: 90,
    alignItems: 'center',
    paddingHorizontal: 20,
    paddingVertical: 10,
    borderRadius: 999,
  },
  text: {
    color: '#fff',
    fontSize: 13,
    fontWeight: '700',
  },
});
