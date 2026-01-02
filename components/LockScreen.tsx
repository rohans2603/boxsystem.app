import { View, Text, Pressable } from 'react-native';
import { typography } from '../constants/typography';

type LockScreenProps = {
  title: string;
  description: string;
  cta: string;
};

export const LockScreen = ({ title, description, cta }: LockScreenProps) => {
  return (
    <View className="bg-navy-900 border border-line-700 rounded-2xl p-6 items-start">
      <Text style={{ fontFamily: typography.heading }} className="text-white text-2xl">
        {title}
      </Text>
      <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
        {description}
      </Text>
      <Pressable className="mt-4 px-4 py-2 rounded-full border border-ice-200">
        <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[3px]">
          {cta}
        </Text>
      </Pressable>
    </View>
  );
};
