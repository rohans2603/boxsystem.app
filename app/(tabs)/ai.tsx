import { useMemo, useState } from 'react';
import { View, Text, ScrollView, TextInput, Pressable } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { LockScreen } from '../../components/LockScreen';
import { buildConciergePlan, ConciergeInput } from '../../services/aiConcierge';
import { userProfile } from '../../data/user';
import { typography } from '../../constants/typography';

const questions = [
  { key: 'height', prompt: 'Height?', hint: 'Example: 5\'10" or 178 cm' },
  { key: 'weight', prompt: 'Weight?', hint: 'Example: 170 lb or 77 kg' },
  { key: 'level', prompt: 'Skill level? (Beginner / Intermediate / Advanced)', hint: 'Choose one' },
  { key: 'focus', prompt: 'Primary focus? (Fitness / Boxing / Hybrid)', hint: 'Choose one' },
  { key: 'daysPerWeek', prompt: 'Workouts per week?', hint: 'Example: 4' },
  { key: 'equipment', prompt: 'Equipment access? (Minimal / Standard / Full)', hint: 'Choose one' },
  { key: 'boxingEmphasis', prompt: 'Boxing emphasis? (Low / Balanced / High)', hint: 'Choose one' }
];

type Message = { id: string; from: 'ai' | 'user'; text: string };

export default function AiConciergeScreen() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'intro',
      from: 'ai',
      text: 'I build high-performance plans that protect recovery. Answer a few questions to start.'
    },
    {
      id: 'q-0',
      from: 'ai',
      text: `${questions[0].prompt} ${questions[0].hint}`
    }
  ]);
  const [input, setInput] = useState('');
  const [step, setStep] = useState(0);
  const [form, setForm] = useState<Partial<ConciergeInput>>({});

  const isPaid = userProfile.isPaidMember;

  const canSend = input.trim().length > 0 && step <= questions.length;

  const handleSend = () => {
    if (!canSend) {
      return;
    }

    const nextMessages = [...messages, { id: `u-${Date.now()}`, from: 'user', text: input.trim() }];
    const updatedForm = { ...form, [questions[step].key]: input.trim() };
    setForm(updatedForm);

    const nextStep = step + 1;
    if (nextStep < questions.length) {
      nextMessages.push({
        id: `q-${nextStep}`,
        from: 'ai',
        text: `${questions[nextStep].prompt} ${questions[nextStep].hint}`
      });
    } else {
      const normalizedForm: ConciergeInput = {
        height: String(updatedForm.height ?? ''),
        weight: String(updatedForm.weight ?? ''),
        level: (updatedForm.level as ConciergeInput['level']) ?? 'Beginner',
        focus: (updatedForm.focus as ConciergeInput['focus']) ?? 'Hybrid',
        daysPerWeek: Number(updatedForm.daysPerWeek ?? 3),
        equipment: (updatedForm.equipment as ConciergeInput['equipment']) ?? 'Standard',
        boxingEmphasis: (updatedForm.boxingEmphasis as ConciergeInput['boxingEmphasis']) ?? 'Balanced'
      };

      const plan = buildConciergePlan(normalizedForm);
      nextMessages.push({
        id: 'plan-1',
        from: 'ai',
        text: `Plan summary: ${plan.summary}`
      });
      nextMessages.push({
        id: 'plan-2',
        from: 'ai',
        text: `Weekly split: ${plan.weeklySplit.join(' / ')}`
      });
      nextMessages.push({
        id: 'plan-3',
        from: 'ai',
        text: `Recovery balance: ${plan.recoveryBalance}`
      });
      nextMessages.push({
        id: 'plan-4',
        from: 'ai',
        text: `Equipment focus: ${plan.equipmentList.join(', ')}. Plan sent to Workouts.`
      });
      nextMessages.push({
        id: 'plan-5',
        from: 'ai',
        text: 'Safety note: Train within your limits and prioritize technique over volume.'
      });
    }

    setMessages(nextMessages);
    setStep(nextStep);
    setInput('');
  };

  const chatContent = useMemo(() => {
    return messages.map((message) => (
      <View
        key={message.id}
        className={`max-w-[85%] rounded-2xl px-4 py-3 mb-3 ${
          message.from === 'ai'
            ? 'bg-navy-900 border border-line-700 self-start'
            : 'bg-ice-200 self-end'
        }`}
      >
        <Text
          style={{ fontFamily: message.from === 'ai' ? typography.body : typography.bodyBold }}
          className={message.from === 'ai' ? 'text-ice-200' : 'text-navy-950'}
        >
          {message.text}
        </Text>
      </View>
    ));
  }, [messages]);

  if (!isPaid) {
    return (
      <LinearGradient colors={['#0A0E14', '#0F1621']} style={{ flex: 1, padding: 20 }}>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[3px]">
          AI Concierge
        </Text>
        <Text style={{ fontFamily: typography.heading }} className="text-white text-4xl mt-2">
          Concierge Locked
        </Text>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
          Access advanced guidance with membership.
        </Text>
        <View className="mt-6">
          <LockScreen
            title="Available with membership"
            description="Continue on website and contact us for details. No pricing in-app."
            cta="Continue on website"
          />
        </View>
      </LinearGradient>
    );
  }

  return (
    <LinearGradient colors={['#0A0E14', '#0F1621']} style={{ flex: 1 }}>
      <View className="px-5 pt-6">
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 text-xs uppercase tracking-[3px]">
          AI Concierge
        </Text>
        <Text style={{ fontFamily: typography.heading }} className="text-white text-4xl mt-2">
          Private Coach
        </Text>
        <Text style={{ fontFamily: typography.body }} className="text-steel-400 mt-2">
          Chat-based plan builder focused on performance longevity.
        </Text>
      </View>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 160 }}>
        {chatContent}
      </ScrollView>
      <View className="px-5 pb-8">
        <View className="flex-row items-center bg-navy-900 border border-line-700 rounded-2xl px-4 py-3">
          <TextInput
            value={input}
            onChangeText={setInput}
            placeholder="Type your response"
            placeholderTextColor="#7D93A6"
            className="flex-1 text-ice-200"
            style={{ fontFamily: typography.body }}
          />
          <Pressable onPress={handleSend} className="ml-3 px-3 py-2 rounded-full border border-line-700">
            <Text style={{ fontFamily: typography.body }} className="text-ice-200 text-xs uppercase tracking-[2px]">
              Send
            </Text>
          </Pressable>
        </View>
      </View>
    </LinearGradient>
  );
}
