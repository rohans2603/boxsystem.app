export const workouts = {
  trainerAssigned: [
    {
      id: 'workout-001',
      title: 'Strength + Power Base',
      focus: 'Athletic Performance',
      duration: '60 min',
      difficulty: 'High',
      exercises: [
        'Trap bar deadlift 5x3',
        'Explosive med ball throws 4x6',
        'Split squat iso 3x30s',
        'Assault bike 6x30s'
      ],
      coachingCues: 'Explode on every rep. Control the eccentric.'
    },
    {
      id: 'workout-002',
      title: 'Boxing Engine',
      focus: 'Boxing Conditioning',
      duration: '45 min',
      difficulty: 'Moderate',
      exercises: [
        'Shadowboxing 4x3:00',
        'Heavy bag 6x2:00',
        'Core circuit 3x10'
      ],
      coachingCues: 'Stay relaxed in the shoulders. Footwork drives power.'
    }
  ],
  aiPlans: [
    {
      id: 'ai-001',
      title: 'AI Plan: Hybrid Performance Week A',
      focus: 'Hybrid',
      duration: '4 sessions',
      difficulty: 'Moderate',
      exercises: [
        'Day 1: Full-body strength + mobility',
        'Day 2: Boxing fundamentals + bag rounds',
        'Day 3: Conditioning intervals',
        'Day 4: Recovery flow + core'
      ],
      coachingCues: 'Respect recovery. Maintain clean technique throughout.'
    }
  ],
  userBuilt: [
    {
      id: 'workout-101',
      title: 'Tempo Conditioning',
      focus: 'Fat Loss',
      duration: '35 min',
      difficulty: 'Moderate',
      exercises: [
        'Rower 6x500m',
        'Kettlebell swings 4x15',
        'Cooldown mobility 8 min'
      ],
      coachingCues: 'Hold steady pace. Recover with nasal breathing.'
    }
  ],
  categories: [
    'Strength & Conditioning',
    'Fat Loss',
    'Athletic Performance',
    'Fundamentals',
    'Technique & Combos',
    'Boxing Conditioning'
  ]
};
