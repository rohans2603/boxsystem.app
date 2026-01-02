import { View, Text, Pressable } from 'react-native';
import { typography } from '../constants/typography';

export type FeedPostProps = {
  post: {
    id: string;
    user: { name: string; handle: string; focus: string };
    type: 'text' | 'workout';
    title: string;
    workout?: string;
    caption: string;
    likes: number;
    comments: number;
    time: string;
  };
};

export const FeedPost = ({ post }: FeedPostProps) => {
  return (
    <View className="bg-navy-900 border border-line-700 rounded-2xl p-4 mb-4">
      <View className="flex-row items-center justify-between">
        <View>
          <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-base">
            {post.user.name}
          </Text>
          <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs">
            {post.user.handle} • {post.user.focus}
          </Text>
        </View>
        <Text style={{ fontFamily: typography.body }} className="text-steel-500 text-xs uppercase tracking-[2px]">
          {post.time}
        </Text>
      </View>
      <Text style={{ fontFamily: typography.heading }} className="text-white text-xl mt-3">
        {post.title}
      </Text>
      {post.type === 'workout' && post.workout ? (
        <Text style={{ fontFamily: typography.body }} className="text-ice-200 mt-2">
          Workout: {post.workout}
        </Text>
      ) : null}
      <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
        {post.caption}
      </Text>
      <View className="flex-row items-center mt-4">
        <Pressable className="px-3 py-1 rounded-full border border-line-700 mr-2">
          <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs">
            {post.likes} Respect
          </Text>
        </Pressable>
        <Pressable className="px-3 py-1 rounded-full border border-line-700">
          <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs">
            {post.comments} Comments
          </Text>
        </Pressable>
      </View>
    </View>
  );
};
