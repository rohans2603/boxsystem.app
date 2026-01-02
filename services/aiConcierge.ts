import knowledgeBase from '../data/knowledgeBase.json';

export type ConciergeInput = {
  height: string;
  weight: string;
  level: 'Beginner' | 'Intermediate' | 'Advanced';
  focus: 'Fitness' | 'Boxing' | 'Hybrid';
  daysPerWeek: number;
  equipment: 'Minimal' | 'Standard' | 'Full';
  boxingEmphasis: 'Low' | 'Balanced' | 'High';
};

export type ConciergePlan = {
  summary: string;
  weeklySplit: string[];
  recoveryBalance: string;
  equipmentList: string[];
};

const toKey = (value: string) => value.toLowerCase();

export const buildConciergePlan = (input: ConciergeInput): ConciergePlan => {
  // TODO: Replace this rule-based logic with an LLM-powered planner.
  const levelKey = toKey(input.level);
  const focusKey = toKey(input.focus);
  const equipmentKey = toKey(input.equipment);

  const splitOptions = (knowledgeBase as any).splits[levelKey][focusKey];
  const equipmentList = (knowledgeBase as any).equipment[equipmentKey];
  const recoveryList = (knowledgeBase as any).recovery;

  const weeklySplit: string[] = [];
  for (let i = 0; i < input.daysPerWeek; i += 1) {
    weeklySplit.push(splitOptions[i % splitOptions.length]);
  }

  const recoveryBalance = `Add ${Math.max(2, 7 - input.daysPerWeek)} recovery touches: ${recoveryList.join(', ')}.`;
  const summary = `Built for ${input.focus.toLowerCase()} focus with ${input.boxingEmphasis.toLowerCase()} boxing emphasis. Maintain long-term performance with recovery discipline.`;

  return {
    summary,
    weeklySplit,
    recoveryBalance,
    equipmentList
  };
};
