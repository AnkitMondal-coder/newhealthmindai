// Comprehensive Medical Symptom Database
export interface MedicalCondition {
  keywords: string[];
  condition: string;
  severity: 'low' | 'medium' | 'high' | 'critical';
  urgency: 'routine' | 'urgent' | 'emergency';
  specialist: string;
  recommendations: string[];
  redFlags: string[];
  confidence: number;
}

export const MEDICAL_CONDITIONS: MedicalCondition[] = [
  // EMERGENCY CONDITIONS
  {
    keywords: ['chest pain', 'heart attack', 'cardiac arrest', 'crushing chest pain', 'chest pressure'],
    condition: 'Possible Heart Attack',
    severity: 'critical',
    urgency: 'emergency',
    specialist: 'Cardiologist',
    recommendations: [
      'Call 911 immediately',
      'Chew aspirin if not allergic',
      'Stay calm and rest',
      'Do not drive yourself to hospital'
    ],
    redFlags: ['Chest pain', 'Shortness of breath', 'Sweating', 'Nausea'],
    confidence: 0.9
  },
  {
    keywords: ['stroke', 'face drooping', 'arm weakness', 'speech difficulty', 'sudden confusion'],
    condition: 'Possible Stroke',
    severity: 'critical',
    urgency: 'emergency',
    specialist: 'Neurologist',
    recommendations: [
      'Call 911 immediately',
      'Note time symptoms started',
      'Do not give food or water',
      'Keep person calm and lying down'
    ],
    redFlags: ['Face drooping', 'Arm weakness', 'Speech problems', 'Time critical'],
    confidence: 0.95
  },
  {
    keywords: ['severe bleeding', 'heavy bleeding', 'bleeding profusely', 'blood loss', 'hemorrhage'],
    condition: 'Severe Bleeding',
    severity: 'critical',
    urgency: 'emergency',
    specialist: 'Emergency Medicine',
    recommendations: [
      'Apply direct pressure to wound',
      'Call 911 immediately',
      'Elevate bleeding area if possible',
      'Do not remove embedded objects'
    ],
    redFlags: ['Heavy blood loss', 'Weakness', 'Dizziness', 'Rapid pulse'],
    confidence: 0.9
  },

  // BLEEDING CONDITIONS
  {
    keywords: ['bleeding from nose', 'nosebleed', 'nose bleeding', 'nasal bleeding'],
    condition: 'Nosebleed (Epistaxis)',
    severity: 'medium',
    urgency: 'urgent',
    specialist: 'ENT Specialist',
    recommendations: [
      'Pinch soft part of nose for 10-15 minutes',
      'Lean forward slightly',
      'Apply ice pack to nose bridge',
      'Avoid blowing nose for several hours',
      'See doctor if bleeding persists over 20 minutes'
    ],
    redFlags: ['Bleeding for over 20 minutes', 'Frequent nosebleeds', 'Blood thinning medications'],
    confidence: 0.85
  },
  {
    keywords: ['bleeding gums', 'gum bleeding', 'blood when brushing', 'bloody gums'],
    condition: 'Gum Bleeding (Gingivitis)',
    severity: 'low',
    urgency: 'routine',
    specialist: 'Dentist',
    recommendations: [
      'Improve oral hygiene routine',
      'Use soft-bristled toothbrush',
      'Rinse with salt water',
      'Schedule dental cleaning',
      'Avoid tobacco products'
    ],
    redFlags: ['Persistent bleeding', 'Swollen gums', 'Bad breath'],
    confidence: 0.8
  },
  {
    keywords: ['rectal bleeding', 'blood in stool', 'bloody stool', 'bleeding from rectum'],
    condition: 'Rectal Bleeding',
    severity: 'high',
    urgency: 'urgent',
    specialist: 'Gastroenterologist',
    recommendations: [
      'See doctor immediately',
      'Note color and amount of blood',
      'Avoid straining during bowel movements',
      'Stay hydrated',
      'Do not ignore this symptom'
    ],
    redFlags: ['Dark red or black blood', 'Abdominal pain', 'Changes in bowel habits'],
    confidence: 0.9
  },

  // RESPIRATORY CONDITIONS
  {
    keywords: ['difficulty breathing', 'shortness of breath', 'can\'t breathe', 'breathing problems', 'dyspnea'],
    condition: 'Breathing Difficulty',
    severity: 'high',
    urgency: 'urgent',
    specialist: 'Pulmonologist',
    recommendations: [
      'Sit upright in comfortable position',
      'Loosen tight clothing',
      'Use prescribed inhaler if available',
      'Seek immediate medical attention',
      'Call 911 if severe'
    ],
    redFlags: ['Blue lips or fingernails', 'Chest pain', 'Confusion', 'Severe distress'],
    confidence: 0.9
  },
  {
    keywords: ['cough', 'persistent cough', 'dry cough', 'wet cough', 'coughing'],
    condition: 'Cough',
    severity: 'low',
    urgency: 'routine',
    specialist: 'General Practitioner',
    recommendations: [
      'Stay hydrated with warm liquids',
      'Use honey for throat soothing',
      'Avoid irritants like smoke',
      'Rest and get adequate sleep',
      'See doctor if persists over 2 weeks'
    ],
    redFlags: ['Blood in cough', 'Fever', 'Weight loss', 'Night sweats'],
    confidence: 0.7
  },

  // FEVER CONDITIONS
  {
    keywords: ['fever', 'high temperature', 'hot', 'burning up', 'pyrexia'],
    condition: 'Fever',
    severity: 'medium',
    urgency: 'urgent',
    specialist: 'General Practitioner',
    recommendations: [
      'Rest and stay hydrated',
      'Take temperature regularly',
      'Use fever reducers as directed',
      'Wear light clothing',
      'Seek medical care if fever exceeds 103°F (39.4°C)'
    ],
    redFlags: ['Temperature over 103°F', 'Severe headache', 'Stiff neck', 'Difficulty breathing'],
    confidence: 0.8
  },

  // PAIN CONDITIONS
  {
    keywords: ['headache', 'head pain', 'migraine', 'severe headache'],
    condition: 'Headache',
    severity: 'medium',
    urgency: 'routine',
    specialist: 'Neurologist',
    recommendations: [
      'Rest in quiet, dark room',
      'Apply cold or warm compress',
      'Stay hydrated',
      'Take over-the-counter pain relievers',
      'Identify and avoid triggers'
    ],
    redFlags: ['Sudden severe headache', 'Fever with headache', 'Vision changes', 'Neck stiffness'],
    confidence: 0.75
  },
  {
    keywords: ['abdominal pain', 'stomach pain', 'belly pain', 'stomach ache'],
    condition: 'Abdominal Pain',
    severity: 'medium',
    urgency: 'urgent',
    specialist: 'Gastroenterologist',
    recommendations: [
      'Rest and avoid solid foods temporarily',
      'Stay hydrated with clear fluids',
      'Apply heat pad to abdomen',
      'Monitor pain intensity and location',
      'Seek medical attention if severe or persistent'
    ],
    redFlags: ['Severe pain', 'Vomiting', 'Fever', 'Blood in vomit or stool'],
    confidence: 0.8
  },

  // SKIN CONDITIONS
  {
    keywords: ['rash', 'skin rash', 'red spots', 'itchy skin', 'skin irritation'],
    condition: 'Skin Rash',
    severity: 'low',
    urgency: 'routine',
    specialist: 'Dermatologist',
    recommendations: [
      'Keep affected area clean and dry',
      'Avoid scratching',
      'Use gentle, fragrance-free products',
      'Apply cool compress for itching',
      'See dermatologist if spreading or worsening'
    ],
    redFlags: ['Rapid spreading', 'Fever with rash', 'Difficulty breathing', 'Severe itching'],
    confidence: 0.7
  },

  // DIGESTIVE CONDITIONS
  {
    keywords: ['nausea', 'feeling sick', 'queasy', 'want to vomit'],
    condition: 'Nausea',
    severity: 'low',
    urgency: 'routine',
    specialist: 'General Practitioner',
    recommendations: [
      'Eat small, frequent meals',
      'Avoid strong odors',
      'Try ginger tea or crackers',
      'Stay hydrated with small sips',
      'Rest in comfortable position'
    ],
    redFlags: ['Persistent vomiting', 'Blood in vomit', 'Severe dehydration', 'Abdominal pain'],
    confidence: 0.7
  },
  {
    keywords: ['vomiting', 'throwing up', 'puking', 'emesis'],
    condition: 'Vomiting',
    severity: 'medium',
    urgency: 'urgent',
    specialist: 'General Practitioner',
    recommendations: [
      'Rest and avoid solid foods',
      'Stay hydrated with small sips of clear fluids',
      'Try oral rehydration solutions',
      'Gradually return to bland foods',
      'Seek medical care if persistent or severe'
    ],
    redFlags: ['Blood in vomit', 'Signs of dehydration', 'Severe abdominal pain', 'High fever'],
    confidence: 0.8
  },

  // MENTAL HEALTH
  {
    keywords: ['depression', 'sad', 'hopeless', 'suicidal thoughts', 'want to die'],
    condition: 'Depression/Mental Health Crisis',
    severity: 'high',
    urgency: 'urgent',
    specialist: 'Psychiatrist',
    recommendations: [
      'Reach out to mental health professional immediately',
      'Contact crisis hotline: 988',
      'Stay with trusted friend or family',
      'Remove access to harmful objects',
      'Go to emergency room if having suicidal thoughts'
    ],
    redFlags: ['Suicidal thoughts', 'Self-harm', 'Hopelessness', 'Social isolation'],
    confidence: 0.9
  }
];

// Enhanced keyword matching function
export function findBestMatch(description: string): MedicalCondition {
  const lowerDesc = description.toLowerCase();
  let bestMatch: MedicalCondition | null = null;
  let highestScore = 0;

  for (const condition of MEDICAL_CONDITIONS) {
    let score = 0;
    let keywordMatches = 0;

    // Check for exact keyword matches
    for (const keyword of condition.keywords) {
      if (lowerDesc.includes(keyword.toLowerCase())) {
        keywordMatches++;
        // Give higher score for longer, more specific keywords
        score += keyword.length * 2;
      }
    }

    // Bonus for multiple keyword matches
    if (keywordMatches > 1) {
      score += keywordMatches * 10;
    }

    // Check for partial matches and related terms
    const words = lowerDesc.split(/\s+/);
    for (const word of words) {
      for (const keyword of condition.keywords) {
        if (keyword.toLowerCase().includes(word) || word.includes(keyword.toLowerCase())) {
          score += 1;
        }
      }
    }

    if (score > highestScore) {
      highestScore = score;
      bestMatch = condition;
    }
  }

  // Return best match or default condition
  return bestMatch || {
    keywords: ['general'],
    condition: 'General Health Concern',
    severity: 'low',
    urgency: 'routine',
    specialist: 'General Practitioner',
    recommendations: [
      'Monitor your symptoms',
      'Rest and stay hydrated',
      'Consider consulting a healthcare provider',
      'Keep track of any changes'
    ],
    redFlags: [],
    confidence: 0.3
  };
}