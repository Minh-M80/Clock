import { Pressable, StyleSheet, Text, View } from 'react-native';

type TabKey = 'Clock' | 'Alarm' | 'Stopwatch' | 'Timer';

type Props = {
  activeTab: TabKey;
  onChangeTab: (tab: TabKey) => void;
};

const tabs: TabKey[] = ['Clock', 'Alarm', 'Stopwatch', 'Timer'];

export default function TopNav({ activeTab, onChangeTab }: Props) {
  return (
    <View style={styles.container}>
      {tabs.map(tab => {
        const isActive = activeTab === tab;

        return (
          <Pressable key={tab} onPress={() => onChangeTab(tab)} style={styles.item}>
            <Text style={[styles.text, isActive && styles.activeText]}>{tab}</Text>
            {isActive ? <View style={styles.line} /> : <View style={styles.linePlaceholder} />}
          </Pressable>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 24,
  },
  item: {
    flex: 1,
    alignItems: 'center',
  },
  text: {
    fontSize: 12,
    color: '#1f1f1f',
  },
  activeText: {
    color: '#ff4d7e',
    fontWeight: '700',
  },
  line: {
    marginTop: 4,
    width: 24,
    height: 3,
    borderRadius: 999,
    backgroundColor: '#ff4d7e',
  },
  linePlaceholder: {
    marginTop: 4,
    width: 24,
    height: 3,
    borderRadius: 999,
    backgroundColor: 'transparent',
  },
});
