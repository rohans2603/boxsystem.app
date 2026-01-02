import { View, Text, ScrollView, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { userProfile, trainingStats } from '../../data/user';
import { profilePosts, workoutHistory } from '../../data/profile';
import { Tag } from '../../components/Tag';
import { SectionHeader } from '../../components/SectionHeader';
import { typography } from '../../constants/typography';

export default function ProfileScreen() {
  return (
    <LinearGradient colors={['#0A0E14', '#0F1621']} style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 140 }}>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[3px]">
          Profile
        </Text>
        <Text style={{ fontFamily: typography.heading }} className="text-white text-4xl mt-2">
          {userProfile.name}
        </Text>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-1">
          @{userProfile.username}
        </Text>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-base">
            Training Identity
          </Text>
          <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
            {userProfile.bio}
          </Text>
          <View className="flex-row flex-wrap mt-3">
            {userProfile.focusTags.map((tag) => (
              <Tag key={tag} label={tag} />
            ))}
          </View>
          <Pressable className="mt-3 px-4 py-2 rounded-full border border-line-700">
            <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
              Edit Profile
            </Text>
          </Pressable>
        </View>

        <View className="mt-6 flex-row justify-between">
          <View className="bg-navy-900 border border-line-700 rounded-2xl p-4 flex-1 mr-2">
            <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[2px]">
              Consistency
            </Text>
            <Text style={{ fontFamily: typography.heading }} className="text-white text-2xl mt-2">
              {trainingStats.consistencyStreak} days
            </Text>
          </View>
          <View className="bg-navy-900 border border-line-700 rounded-2xl p-4 flex-1 ml-2">
            <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[2px]">
              Recovery streak
            </Text>
            <Text style={{ fontFamily: typography.heading }} className="text-white text-2xl mt-2">
              {trainingStats.recoveryStreak}
            </Text>
          </View>
        </View>

        <View className="mt-8">
          <SectionHeader title="Posts" actionLabel="View" />
          <View className="flex-row flex-wrap">
            {profilePosts.map((post) => (
              <View key={post.id} className="bg-navy-900 border border-line-700 rounded-2xl p-4 mb-3 mr-3" style={{ width: '46%' }}>
                <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-sm">
                  {post.title}
                </Text>
                <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs mt-1 uppercase tracking-[2px]">
                  {post.type}
                </Text>
              </View>
            ))}
          </View>
        </View>

        <View className="mt-8">
          <SectionHeader title="Workout History" />
          {workoutHistory.map((item) => (
            <View key={item.id} className="bg-navy-900 border border-line-700 rounded-2xl p-4 mb-3">
              <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-base">
                {item.title}
              </Text>
              <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-1">
                {item.date} • Load {item.load}
              </Text>
            </View>
          ))}
        </View>

        <View className="mt-6 bg-navy-900 border border-line-700 rounded-2xl p-4">
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-sm">
            Safety reminder
          </Text>
          <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
            Training is intense. Prioritize technique, rest, and recovery signals to avoid burnout.
          </Text>
        </View>
      </ScrollView>
    </LinearGradient>
  );
}
