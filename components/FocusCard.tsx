import { View, Text } from 'react-native';
import { typography } from '../constants/typography';

export type FocusCardProps = {
  title: string;
  subtitle: string;
  detail: string;
};

export const FocusCard = ({ title, subtitle, detail }: FocusCardProps) => {
  return (
    <View className="bg-navy-900 border border-line-700 rounded-2xl p-4">
      <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[3px]">
        Daily Focus
      </Text>
      <Text style={{ fontFamily: typography.heading }} className="text-white text-2xl mt-2">
        {title}
      </Text>
      <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
        {subtitle}
      </Text>
      <Text style={{ fontFamily: typography.body }} className="text-ice-200 mt-3">
        {detail}
      </Text>
    </View>
  );
};
