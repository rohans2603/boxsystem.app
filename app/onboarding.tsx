import { View, Text, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { typography } from '../constants/typography';

const options = {
  goals: ['Fitness', 'Boxing', 'Hybrid'],
  experience: ['Beginner', 'Intermediate', 'Advanced'],
  frequency: ['3 days', '4 days', '5 days', '6 days'],
  equipment: ['Minimal', 'Standard', 'Full']
};

export default function OnboardingScreen() {
  return (
    <LinearGradient colors={['#0A0E14', '#0F1621']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 140 }}>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[3px]">
          Onboarding
        </Text>
        <Text style={{ fontFamily: typography.heading }} className="text-white text-4xl mt-2">
          Build Your System
        </Text>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
          Every plan respects long-term performance. Answer a few questions to personalize.
        </Text>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-base">
            Primary Goal
          </Text>
          <View className="flex-row flex-wrap mt-3">
            {options.goals.map((item) => (
              <Pressable key={item} className="px-3 py-2 rounded-full border border-line-700 mr-2 mb-2">
                <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-base">
            Experience Level
          </Text>
          <View className="flex-row flex-wrap mt-3">
            {options.experience.map((item) => (
              <Pressable key={item} className="px-3 py-2 rounded-full border border-line-700 mr-2 mb-2">
                <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-base">
            Training Frequency
          </Text>
          <View className="flex-row flex-wrap mt-3">
            {options.frequency.map((item) => (
              <Pressable key={item} className="px-3 py-2 rounded-full border border-line-700 mr-2 mb-2">
                <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-base">
            Equipment Access
          </Text>
          <View className="flex-row flex-wrap mt-3">
            {options.equipment.map((item) => (
              <Pressable key={item} className="px-3 py-2 rounded-full border border-line-700 mr-2 mb-2">
                <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
                  {item}
                </Text>
              </Pressable>
            ))}
          </View>
        </View>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-base">
            Height & Weight
          </Text>
          <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
            Capture on device later. Used for performance baselines only.
          </Text>
        </View>

        <View className="mt-8">
          <Pressable className="px-5 py-3 rounded-full border border-ice-200">
            <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[3px] text-center">
              Finish Onboarding
            </Text>
          </Pressable>
        </View>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-sm">
            Safety disclaimer
          </Text>
          <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
            Boxing and conditioning involve impact and fatigue. Train responsibly and consult a professional when needed.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
