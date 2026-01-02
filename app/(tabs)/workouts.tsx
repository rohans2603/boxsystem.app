import { View, Text, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { workouts } from '../../data/workouts';
import { userProfile } from '../../data/user';
import { isTrialActive, getDaysSince } from '../../services/access';
import { SectionHeader } from '../../components/SectionHeader';
import { LockScreen } from '../../components/LockScreen';
import { typography } from '../../constants/typography';

const WorkoutCard = ({ title, focus, duration, difficulty, exercises, coachingCues }: any) => {
  return (
    <View className="bg-navy-900 border border-line-700 rounded-2xl p-4 mb-4">
      <View className="flex-row items-center justify-between">
        <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-lg">
          {title}
        </Text>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[2px]">
          {duration}
        </Text>
      </View>
      <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-1">
        {focus} • {difficulty}
      </Text>
      <View className="mt-3">
        {exercises.map((exercise: string, index: number) => (
          <Text key={`${title}-ex-${index}`} style={{ fontFamily: typography.body }} className="text-ice-200">
            • {exercise}
          </Text>
        ))}
      </View>
      <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-3">
        Coach: {coachingCues}
      </Text>
      <View className="flex-row mt-4">
        {['Save', 'Duplicate', 'Edit'].map((label) => (
          <Pressable key={label} className="px-3 py-2 rounded-full border border-line-700 mr-2">
            <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
              {label}
            </Text>
          </Pressable>
        ))}
      </View>
    </View>
  );
};

export default function WorkoutsScreen() {
  const trialActive = isTrialActive(userProfile.trialStart);
  const trialDaysUsed = getDaysSince(userProfile.trialStart);

  return (
    <LinearGradient colors={['#0A0E14', '#0F1621', '#0A0E14']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 140 }}>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[3px]">
          Trainer Workflows
        </Text>
        <Text style={{ fontFamily: typography.heading }} className="text-white text-4xl mt-2">
          Workouts
        </Text>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
          Fitness first, boxing sharpened. Progress without burnout.
        </Text>

        {!trialActive ? (
          <View className="mt-6">
            <LockScreen
              title="Workouts Locked"
              description="Your 7-day training access has ended. Continue on the website and contact us for details."
              cta="Continue on website"
            />
          </View>
        ) : (
          <Text style={{ fontFamily: typography.body }} className="text-ice-200 mt-4">
            Trial access day {trialDaysUsed + 1} of 7.
          </Text>
        )}

        <View className="mt-8">
          <SectionHeader title="Workout Sources" />
          <View className="flex-row flex-wrap">
            {['Trainer-assigned', 'User-built'].map((item) => (
              <View key={item} className="px-3 py-2 rounded-full border border-line-700 mr-2 mb-2">
                <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[2px]">
                  {item}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-8">
          <SectionHeader title="Workout Types" />
          <View className="flex-row flex-wrap">
            {workouts.categories.map((item) => (
              <View key={item} className="px-3 py-2 rounded-full border border-line-700 mr-2 mb-2">
                <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
                  {item}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-8">
          <SectionHeader title="Trainer Assigned" actionLabel="Schedule" />
          {workouts.trainerAssigned.map((workout) => (
            <WorkoutCard key={workout.id} {...workout} />
          ))}
        </View>

        <View className="mt-8">
          <SectionHeader title="AI Concierge Plans" actionLabel="Sync" />
          {workouts.aiPlans.map((workout) => (
            <WorkoutCard key={workout.id} {...workout} />
          ))}
        </View>

        <View className="mt-8">
          <SectionHeader title="Your Builds" actionLabel="New" />
          {workouts.userBuilt.map((workout) => (
            <WorkoutCard key={workout.id} {...workout} />
          ))}
        </View>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-sm">
            Safety note
          </Text>
          <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
            Boxing and conditioning are demanding. Train within your limits, prioritize form, and consult a professional if unsure.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
