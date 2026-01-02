import { View, Text } from 'react-native';
import { typography } from '../constants/typography';

type TagProps = {
  label: string;
};

export const Tag = ({ label }: TagProps) => {
  return (
    <View className="px-3 py-1 rounded-full border border-line-700 mr-2 mb-2">
      <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[2px]">
        {label}
      </Text>
    </View>
  );
};
