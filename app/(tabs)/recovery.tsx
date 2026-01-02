import { View, Text, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { SectionHeader } from '../../components/SectionHeader';
import { recoverySessions, recoveryGuidance } from '../../data/recovery';
import { typography } from '../../constants/typography';

export default function RecoveryScreen() {
  return (
    <LinearGradient colors={['#0B121A', '#0F1621']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 140 }}>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[3px]">
          Recovery System
        </Text>
        <Text style={{ fontFamily: typography.heading }} className="text-white text-4xl mt-2">
          Recovery
        </Text>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
          Sustainable performance starts with recovery discipline.
        </Text>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <SectionHeader title="Recovery Check-In" />
          <Text style={{ fontFamily: typography.body }} className="text-ice-200">
            How do you feel today?
          </Text>
          <View className="flex-row mt-3">
            {['Fresh', 'Neutral', 'Heavy'].map((item) => (
              <Pressable key={item} className="px-3 py-2 rounded-full border border-line-700 mr-2">
                <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[2px]">
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="mt-8">
          <SectionHeader title="Suggested Recovery" actionLabel="Adjust" />
          {recoverySessions.map((session) => (
            <View key={session.id} className="bg-navy-900 border border-line-700 rounded-2xl p-4 mb-4">
              <View className="flex-row items-center justify-between">
                <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-lg">
                  {session.title}
                </Text>
                <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[2px]">
                  {session.duration}
                </Text>
              </View>
              <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-1">
                {session.intensity} • {session.focus}
              </Text>
              <Text style={{ fontFamily: typography.body }} className="text-ice-200 mt-3">
                {session.notes}
              </Text>
              <Pressable className="mt-4 px-3 py-2 rounded-full border border-line-700">
                <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
                  Start Session
                </Text>
              </Pressable>
            </View>
          ))}
        </View>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-sm">
            Overtraining awareness
          </Text>
          {recoveryGuidance.map((item) => (
            <Text key={item} style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
              • {item}
            </Text>
          ))}
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
