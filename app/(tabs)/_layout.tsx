import { SafeAreaView, StyleSheet, View } from 'react-native';
import { Slot, usePathname, router } from 'expo-router';
import TopNav from '../../components/TopNav';

export default function TabsLayout() {
  const pathname = usePathname();

  const activeTab =
    pathname === '/alarm'
      ? 'Alarm'
      : pathname === '/stopwatch'
      ? 'Stopwatch'
      : pathname === '/timer'
      ? 'Timer'
      : 'Clock';

  const handleChangeTab = (tab: 'Clock' | 'Alarm' | 'Stopwatch' | 'Timer') => {
    if (tab === 'Clock') router.replace('/');
    if (tab === 'Alarm') router.replace('/alarm');
    if (tab === 'Stopwatch') router.replace('/stopwatch');
    if (tab === 'Timer') router.replace('/timer');
  };

  return (
    <SafeAreaView style={styles.safeArea}>
      <View style={styles.phoneCard}>
        <TopNav activeTab={activeTab} onChangeTab={handleChangeTab} />
        <View style={styles.content}>
          <Slot />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#4b145d',
    justifyContent: 'center',
    alignItems: 'center',
  },
  phoneCard: {
    width: 320,
    minHeight: 640,
    backgroundColor: '#ffffff',
    borderRadius: 24,
    padding: 16,
  },
  content: {
    flex: 1,
  },
});
