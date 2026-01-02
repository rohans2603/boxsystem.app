import { View, Text, Pressable } from 'react-native';
import { typography } from '../constants/typography';

type SectionHeaderProps = {
  title: string;
  actionLabel?: string;
  onPress?: () => void;
};

export const SectionHeader = ({ title, actionLabel, onPress }: SectionHeaderProps) => {
  return (
    <View className="flex-row items-center justify-between mb-3">
      <Text style={{ fontFamily: typography.bodyBold }} className="text-white text-lg tracking-wide">
        {title}
      </Text>
      {actionLabel ? (
        <Pressable onPress={onPress} className="px-3 py-1 rounded-full border border-line-700">
          <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-widest">
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
};
