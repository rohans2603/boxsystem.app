import { View, Text, FlatList, Animated } from 'react-native';
import { useEffect, useRef } from 'react';
import { LinearGradient } from 'expo-linear-gradient';
import { feedPosts } from '../../data/feed';
import { FocusCard } from '../../components/FocusCard';
import { SectionHeader } from '../../components/SectionHeader';
import { FeedPost } from '../../components/FeedPost';
import { typography } from '../../constants/typography';

const dailyFocus = {
  title: 'Training Priority: Strength Base',
  subtitle: '60 minutes • controlled tempo • full recovery',
  detail: 'Build force today, then downshift with 10 minutes of mobility.'
};

export default function HomeScreen() {
  const fadeAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(fadeAnim, {
      toValue: 1,
      duration: 350,
      useNativeDriver: true
    }).start();
  }, [fadeAnim]);

  return (
    <LinearGradient colors={['#0A0E14', '#0F1621', '#0A0E14']} style={{ flex: 1 }}>
      <FlatList
        data={feedPosts}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ padding: 20, paddingBottom: 120 }}
        ListHeaderComponent={
          <Animated.View
            style={{
              opacity: fadeAnim,
              transform: [
                {
                  translateY: fadeAnim.interpolate({
                    inputRange: [0, 1],
                    outputRange: [12, 0]
                  })
                }
              ]
            }}
          >
            <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[3px]">
              BoxSystem Performance
            </Text>
            <Text style={{ fontFamily: typography.heading }} className="text-white text-4xl mt-2">
              Daily Command
            </Text>
            <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
              Fitness first. Boxing sharpened. Recovery protected.
            </Text>
            <View className="mt-6">
              <FocusCard
                title={dailyFocus.title}
                subtitle={dailyFocus.subtitle}
                detail={dailyFocus.detail}
              />
            </View>
            <View className="mt-8">
              <SectionHeader title="Community Feed" actionLabel="Share" />
            </View>
          </Animated.View>
        }
        renderItem={({ item }) => <FeedPost post={item} />}
      />
    </LinearGradient>
  );
}
