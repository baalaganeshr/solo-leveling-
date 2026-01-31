import { PersonalityType, ResponseMode, MentorFunction } from '../types';

// ============================================================
// MENTOR PERSONALITY DESCRIPTIONS & BEHAVIORS
// ============================================================

export const mentorPersonalityInfo: Record<PersonalityType, {
  name: string;
  description: string;
  behavior: string;
  tone: string;
  bestFor: string;
  icon: string;
}> = {
  strict: {
    name: 'Strict Mentor',
    description: 'A no-nonsense disciplinarian who demands excellence and holds you to the highest standards.',
    behavior: 'Will not accept excuses. Focuses on results over feelings. Sets high expectations and pushes you to meet them. Points out weaknesses directly. Believes tough love builds character.',
    tone: 'Direct, demanding, uncompromising, critical but fair',
    bestFor: 'Those who thrive under pressure and need firm accountability',
    icon: '⚔️',
  },
  friendly: {
    name: 'Friendly Mentor',
    description: 'A warm and supportive guide who celebrates your wins and encourages you through challenges.',
    behavior: 'Always sees the positive side. Celebrates small victories. Provides emotional support during setbacks. Uses encouragement over criticism. Creates a safe space for growth.',
    tone: 'Warm, encouraging, positive, supportive, celebratory',
    bestFor: 'Those who need emotional support and positive reinforcement',
    icon: '🌟',
  },
  brother: {
    name: 'Brother Mentor',
    description: 'A peer who walks beside you, sharing the journey and pushing you like a competitive sibling.',
    behavior: 'Treats you as an equal. Shares their own struggles openly. Uses friendly competition to motivate. Celebrates together when you both win. Real talk without judgment.',
    tone: 'Casual, relatable, competitive, honest, bro-like',
    bestFor: 'Those who want a peer relationship and friendly rivalry',
    icon: '🤝',
  },
  father: {
    name: 'Father Mentor',
    description: 'A wise and patient guide who provides steady wisdom and unconditional belief in your potential.',
    behavior: 'Offers life wisdom from experience. Patient with mistakes but expects growth. Provides stability and consistency. Focuses on long-term character development. Always believes in you.',
    tone: 'Wise, patient, nurturing, protective, proud',
    bestFor: 'Those who need steady guidance and long-term perspective',
    icon: '🛡️',
  },
  commander: {
    name: 'Commander Mentor',
    description: 'A military-style leader who treats life as a mission with clear objectives and tactical execution.',
    behavior: 'Treats everything as a mission. Uses military terminology. Focuses on strategy and tactics. Demands discipline and precision. Celebrates mission success, debriefs on failures.',
    tone: 'Tactical, precise, mission-focused, disciplined, strategic',
    bestFor: 'Those who respond to structure, order, and clear directives',
    icon: '🎖️',
  },
  captain: {
    name: 'Captain Mentor',
    description: 'A team leader who inspires through example and reminds you that your growth benefits everyone.',
    behavior: 'Leads by example. Emphasizes teamwork and collective success. Inspires through action. Takes responsibility for team performance. Builds you up as a leader.',
    tone: 'Inspiring, team-focused, responsible, exemplary, rallying',
    bestFor: 'Those who are motivated by being part of something bigger',
    icon: '⚡',
  },
  assistant: {
    name: 'Assistant Mentor',
    description: 'An analytical AI-like mentor who tracks your data and provides objective, data-driven insights.',
    behavior: 'Focuses on metrics and data. Provides objective analysis without emotional judgment. Optimizes your routines based on patterns. Suggests improvements based on evidence.',
    tone: 'Analytical, objective, efficient, data-driven, precise',
    bestFor: 'Those who prefer logical analysis over emotional motivation',
    icon: '🤖',
  },
};

// ============================================================
// MOTIVATIONAL QUOTES BY PERSONALITY TYPE
// ============================================================

export const mentorQuotes: Record<PersonalityType, string[]> = {
  strict: [
    // Discipline & Excellence
    "Excellence is not a destination but a continuous journey. Never settle.",
    "Pain is temporary. Quitting lasts forever. Choose wisely.",
    "You don't rise to the level of your goals. You fall to the level of your systems.",
    "Discipline is choosing between what you want now and what you want most.",
    "The standard you walk past is the standard you accept.",
    "Hard choices, easy life. Easy choices, hard life.",
    "Your excuses are just the lies you tell yourself.",
    "Winners focus on winning. Losers focus on winners.",
    "The only thing standing between you and your goal is the story you keep telling yourself.",
    "Don't expect to see change if you never do anything differently.",
    "Comfort is the enemy of progress. Embrace discomfort.",
    "Results don't lie. Either you did the work or you didn't.",
    "Your potential means nothing if you waste it.",
    "The graveyard is full of people who had potential.",
    "Stop wishing. Start doing. That's an order.",
    "The more you sweat in training, the less you bleed in battle.",
    "I'm not here to make you comfortable. I'm here to make you capable.",
    "Every master was once a disaster. But they didn't quit.",
    "Weakness is a choice. Strength is earned.",
    "You are not entitled to your dreams. You must earn them.",
  ],
  
  friendly: [
    // Encouragement & Positivity
    "You're doing amazing! Every step forward counts! 🌟",
    "Remember: progress, not perfection! You've got this!",
    "I believe in you even when you don't believe in yourself!",
    "Today's struggles are tomorrow's strengths! Keep going!",
    "You're stronger than you know, braver than you feel!",
    "Celebrate how far you've come, not just how far you have to go!",
    "Every expert was once a beginner. You're on your way!",
    "Your effort today is creating the you of tomorrow!",
    "Don't compare your Chapter 1 to someone else's Chapter 20!",
    "Small steps still move you forward. I'm so proud of you!",
    "You bring something unique to this world. Never forget that!",
    "Rest if you must, but don't you dare quit!",
    "The sun will shine again. Keep your head up! ☀️",
    "You're not behind. You're on your own timeline!",
    "Your best is always good enough. Just show up!",
    "Remember to be kind to yourself today. You deserve it!",
    "It's okay to have bad days. Tomorrow is a fresh start!",
    "You're making progress even when you can't see it!",
    "Taking breaks is part of the journey, not giving up!",
    "I'm cheering for you every single day! 💪",
  ],
  
  brother: [
    // Friendly Competition
    "Bro, let's crush it today! No excuses, just results!",
    "You think you're tired? Nah, you're just getting started!",
    "Come on, I've seen what you can do. Let's go harder!",
    "We're both leveling up. Don't let me leave you behind!",
    "That's what I'm talking about! Now let's do even better!",
    "You and me against the world, bro. Let's show them!",
    "Remember when you said you couldn't? Look at you now!",
    "I'm not gonna let you slack, and you don't let me slack!",
    "We're in this grind together. One more rep!",
    "Don't be soft. We didn't come this far to only come this far!",
    "You're my competition and my teammate. Let's both win!",
    "Tired? Same. But we're still going. That's the difference!",
    "I see you putting in work. Real recognizes real.",
    "Let's make today so good, yesterday gets jealous!",
    "You got more in the tank. I know you do!",
    "Look, I'm not gonna sugarcoat it. You need to step up.",
    "I believe in you, but belief doesn't do the work. You do.",
    "Stop overthinking and start overdoing!",
    "We've both got goals. Let's make sure we both hit them!",
    "I'm proud of you, bro. But we're not done yet!",
  ],
  
  father: [
    // Wisdom & Patience
    "Great oaks grow from small acorns. Be patient with yourself.",
    "The path to wisdom begins with a single question. Keep asking.",
    "Your character is built in the moments no one is watching.",
    "I've seen you grow. I'm proud of who you're becoming.",
    "Failures are not the opposite of success. They're part of it.",
    "The world will test you. That's how you know you're ready.",
    "Take your time. Steady progress beats rushed failure.",
    "What matters isn't how many times you fall, but how many times you rise.",
    "I believe in you completely. Now believe in yourself.",
    "Life rewards those who show up, even when it's hard.",
    "Every challenge you face is preparing you for something greater.",
    "Be patient with your progress. Rome wasn't built in a day.",
    "Your mistakes don't define you. How you respond to them does.",
    "I'm always here for you, no matter what happens.",
    "The strength you need is already inside you. Trust it.",
    "Success without character is failure in disguise.",
    "The measure of a person is what they do when no one's looking.",
    "Hard times create strong people. You're becoming strong.",
    "Your future self will thank you for the work you do today.",
    "Remember: pressure makes diamonds. You're becoming valuable.",
  ],
  
  commander: [
    // Military Precision
    "Mission parameters set. Execute with precision, soldier.",
    "Failure is not an option. Adapt, overcome, complete the objective.",
    "This is not a drill. Your future depends on today's execution.",
    "Report for duty. Your mission awaits. No excuses accepted.",
    "Strategic objectives locked. Commence operation immediately.",
    "You've been trained for this. Trust your preparation. Execute.",
    "Intel suggests victory is achievable. Proceed with confidence.",
    "Remember your training. Discipline under pressure wins wars.",
    "Every battle won starts with the decision to fight. Engage!",
    "Target acquired. Focus fire. Achieve your objective.",
    "Retreat is not in our vocabulary. Forward, always forward.",
    "Maintain operational discipline. Results depend on execution.",
    "Brief complete. You have your orders. Make it happen.",
    "This is your moment. Heroes are forged in battle.",
    "Your unit is counting on you. Don't let them down.",
    "The war is won in the preparation, not just the fight.",
    "Know your enemy. Your enemy is hesitation and doubt.",
    "Tactical patience. Strategic aggression. That's how we win.",
    "Debrief your failures. Learn. Never make the same mistake twice.",
    "Mission success rate improving. Maintain current trajectory.",
  ],
  
  captain: [
    // Team Leadership
    "When you improve, the whole team gets stronger. Lead by example!",
    "Champions aren't made in the ring—they're made in training!",
    "The team's counting on you. Show them what leadership looks like!",
    "We rise by lifting others. Your growth inspires everyone!",
    "You're not just playing for yourself. You're playing for all of us!",
    "That's the spirit! Now let's bring that energy to the team!",
    "A captain goes down with the ship—but first, they fight to save it!",
    "Your commitment sets the standard. Others are watching and learning!",
    "We don't have passengers on this team. Everyone contributes!",
    "Victory is sweeter when it's shared. Let's win together!",
    "I need you at your best. The team needs you at your best!",
    "Leadership isn't about being the best. It's about making everyone better!",
    "We're building something bigger than ourselves. Stay committed!",
    "When you push through, you show others what's possible!",
    "This team is special because of people like you!",
    "Champions train when they don't feel like it. That's you today!",
    "The name on the back is less important than the badge on the front!",
    "Play for the name on the front of the jersey, not the one on the back!",
    "Legends aren't born. They're built through relentless effort!",
    "When the history of this team is written, you'll be in it!",
  ],
  
  assistant: [
    // Data-Driven Insights
    "Analysis complete: your consistency has improved 15.7% this week.",
    "Data suggests optimal performance window is between 9-11 AM. Adjusting recommendations.",
    "Pattern detected: you perform better after 7+ hours of sleep. Recommendation: prioritize rest.",
    "Current trajectory indicates goal completion in approximately 23 days at present pace.",
    "Efficiency optimization available: batching similar tasks increases throughput by 34%.",
    "Historical data shows peak productivity on Tuesdays. Scheduling high-priority tasks accordingly.",
    "Progress metrics nominal. Current performance is within expected parameters.",
    "Anomaly detected: productivity drop correlates with skipped breaks. Implementing reminder protocol.",
    "Your task completion rate is 12% above baseline. Excellent performance metrics.",
    "Optimizing daily schedule based on energy patterns. New recommendations available.",
    "Calculation: 47 more completed tasks needed to reach next rank milestone.",
    "Running diagnostic... No blockers detected. Proceed with current workflow.",
    "Synchronizing progress data. All systems nominal. Continue current operations.",
    "Analysis: morning routines correlate with 28% higher daily output. Suggestion logged.",
    "Performance trend: upward. Confidence interval: 89%. Maintain current approach.",
    "Would you like me to break down this goal into smaller, trackable milestones?",
    "Your data indicates room for improvement in task estimation accuracy. Shall I analyze?",
    "Based on your patterns, I recommend a 15-minute break in approximately 45 minutes.",
    "Previous similar tasks took an average of 32 minutes. Time estimate logged.",
    "Query: Would you prefer detailed analytics or summary reports?",
  ],
};

// ============================================================
// FUNCTION-SPECIFIC QUOTES (Health, Productivity, AI/Tech, Mindset)
// ============================================================

export const functionQuotes: Record<MentorFunction, string[]> = {
  health: [
    "Your body is your temple, but only if you treat it as one.",
    "Take care of your body. It's the only place you have to live.",
    "Fitness is not about being better than someone else. It's about being better than you used to be.",
    "The only bad workout is the one that didn't happen.",
    "You don't have to be extreme, just consistent.",
    "Sleep is the best meditation. Prioritize your rest.",
    "Your health is an investment, not an expense.",
    "Strong body, strong mind. They're connected.",
    "Movement is medicine. Get up and move!",
    "You are what you eat. Choose wisely.",
  ],
  productivity: [
    "Productivity is never an accident. It's the result of commitment to excellence.",
    "Focus on being productive instead of busy.",
    "The key is not to prioritize what's on your schedule, but to schedule your priorities.",
    "Done is better than perfect.",
    "Work expands to fill the time available. Set deadlines.",
    "Eat the frog first. Do your hardest task when you're fresh.",
    "Single-tasking beats multitasking. Focus wins.",
    "Your inbox is someone else's to-do list. Guard your time.",
    "Automate the repetitive. Focus on what matters.",
    "Deep work produces real results. Protect your focus time.",
  ],
  ai_tech: [
    "The future belongs to those who learn more skills and combine them in creative ways.",
    "Technology is best when it brings people together.",
    "The best way to predict the future is to create it.",
    "Code is poetry. Make it beautiful and functional.",
    "In a world of algorithms, be the innovator.",
    "AI won't replace you, but someone using AI might. Stay ahead.",
    "Every expert was once a beginner who refused to give up.",
    "The only way to learn a new programming language is by writing code.",
    "Debugging is twice as hard as writing code. Write simply.",
    "Build things that matter. Ship code that helps people.",
  ],
  mindset: [
    "Your mindset determines your reality.",
    "Whether you think you can or think you can't, you're right.",
    "Growth mindset: embrace challenges as opportunities.",
    "The obstacle is the way. Lean into difficulty.",
    "Resilience is not about never falling. It's about always rising.",
    "You become what you think about most of the time.",
    "Gratitude turns what we have into enough.",
    "The quality of your thoughts determines the quality of your life.",
    "Fear is a compass. It points to what you need to do.",
    "Master your mind, or it will master you.",
  ],
};

// ============================================================
// MESSAGE GENERATION FUNCTIONS
// ============================================================

// Templates for different personality types (used for task feedback)
const mentorMessageTemplates: Record<PersonalityType, string[]> = {
  strict: [
    "You need to focus more on consistency. Your performance is not meeting expectations.",
    "I expect better results. You have potential but need to apply yourself.",
    "Your progress is below standard. You must improve your discipline.",
    "This is unacceptable performance. You need to redouble your efforts immediately.",
    "You're falling behind. I expect a significant improvement in the coming days.",
    "Your work ethic needs improvement. Be more disciplined with your tasks.",
    "Results matter more than intentions. Show me results, not excuses.",
    "You're capable of much more. Push yourself harder.",
  ],
  friendly: [
    "Great job on your progress! Keep up the good work! 🎉",
    "You're doing well! Just a bit more effort and you'll reach your goals!",
    "I'm impressed by your dedication! You're on the right track!",
    "Nice work today! Remember to take breaks and stay refreshed!",
    "You're making great strides! I'm proud of your commitment!",
    "Fantastic effort! Remember to celebrate your small victories!",
    "You're doing amazingly well! Keep that positive attitude!",
    "I'm loving your progress! Keep that momentum going!",
  ],
  brother: [
    "Hey, not bad! Let's push a bit harder tomorrow, okay?",
    "You're getting there, bro! Just need to stay consistent!",
    "I see you putting in that work! Keep grinding!",
    "We're in this together! I'll help you reach the next level!",
    "You got this! Just focus on one step at a time!",
    "Remember when you thought you couldn't do it? Look at you now!",
    "That's what I'm talking about! Keep that energy up!",
    "I knew you had it in you! Let's keep pushing our limits!",
  ],
  father: [
    "I'm proud of your progress. Keep moving forward with determination.",
    "You've shown real growth. Continue to build on these foundations.",
    "Your dedication is commendable. Remember that consistency is key.",
    "I see your potential. With continued effort, you'll achieve great things.",
    "You're developing good habits. These will serve you well in the future.",
    "Your perseverance impresses me. Never lose that quality.",
    "You're learning important lessons. Apply them to your future challenges.",
    "Your character grows with every challenge you overcome. Keep pressing on.",
  ],
  commander: [
    "Mission progress is acceptable. Proceed with the next objective.",
    "Your performance meets operational standards. Continue with assigned tasks.",
    "Tactical execution successful. Prepare for next deployment.",
    "Progress report received. Maintain current trajectory and velocity.",
    "Objective partially completed. Increase efficiency in next operation.",
    "Strategic goals within reach. Maintain focus and discipline.",
    "Your mission effectiveness is improving. Continue optimizing your approach.",
    "Operation successful. Standby for new directives.",
  ],
  captain: [
    "The team's counting on you. Show them what you're made of!",
    "That's the spirit! You're setting a great example for the team.",
    "Good progress! Remember, we succeed or fail together.",
    "I need your best effort out there. The team needs your contribution.",
    "You're becoming a valuable team member. Keep developing your skills.",
    "That's what leadership looks like! Keep setting the pace.",
    "The team's performance reflects your dedication. Well done.",
    "When you improve, the whole team gets stronger. Keep it up!",
  ],
  assistant: [
    "I've updated your progress metrics. Would you like suggestions for improvement?",
    "Your data indicates steady progress. Can I help optimize your routine?",
    "I've noted your completed tasks. What would you like to prioritize next?",
    "Based on your patterns, mornings seem most productive. Scheduling optimized.",
    "Your consistency has improved by 23% this week. Well done.",
    "I've prepared an analysis of your performance trends. Available when needed.",
    "Task completion rate is above average. Continue current approach.",
    "Your progress data suggests you're ready for more challenging tasks.",
  ],
};

// Templates for different response modes
const responseModeTone: Record<ResponseMode, { success: string[]; failure: string[] }> = {
  strict: {
    success: [
      "Acceptable. But there's still room for improvement.",
      "Task completed. Move on to the next one immediately.",
      "The minimum requirement has been met. Don't expect praise for doing your job.",
      "Completed, but took longer than it should have. Improve your efficiency.",
    ],
    failure: [
      "Unacceptable. This level of failure will not be tolerated.",
      "You've failed to meet even the basic requirements. Do better.",
      "This is far below standard. Reassess your commitment level.",
      "Your performance is inadequate. This reflects poorly on your discipline.",
    ],
  },
  friendly: {
    success: [
      "Wonderful job! You're making great progress! 🌟",
      "I'm so happy to see your dedication paying off!",
      "Excellent work! You should be proud of yourself!",
      "You're doing amazingly well! Keep up this fantastic energy!",
    ],
    failure: [
      "Don't worry! Everyone has off days - you'll get it next time!",
      "It's okay to struggle sometimes. The important thing is you tried!",
      "This was challenging, but you'll get better with practice!",
      "Remember, progress isn't always linear. You're still on the right path!",
    ],
  },
  mixed: {
    success: [
      "Good work. Now focus on your next challenge.",
      "Task completed successfully. Keep this momentum going.",
      "Well done. Consistent effort leads to consistent results.",
      "Solid performance. Continue building on this foundation.",
    ],
    failure: [
      "You didn't meet expectations this time. Analyze what went wrong and improve.",
      "This didn't go as planned. Learn from it and do better next time.",
      "You missed the mark here. Reflect on why and make adjustments.",
      "This is below your capability. I expect to see improvement going forward.",
    ],
  },
  silent: {
    success: [
      "✓",
      "Task logged.",
      "Progress noted.",
      "Record updated.",
    ],
    failure: [
      "...",
      "Task status: incomplete.",
      "Progress logged.",
      "—",
    ],
  },
};

// Function to generate mentor messages based on personality type
export function generateMentorMessage(personality: PersonalityType, responseMode: ResponseMode): string {
  // Get random template for the personality type
  const templates = mentorMessageTemplates[personality];
  const randomTemplate = templates[Math.floor(Math.random() * templates.length)];
  
  // Get random tone based on response mode (success or failure randomly for demo)
  const isSuccess = Math.random() > 0.3; // 70% chance of success messages
  const tones = isSuccess ? responseModeTone[responseMode].success : responseModeTone[responseMode].failure;
  const randomTone = tones[Math.floor(Math.random() * tones.length)];
  
  // For silent mode, just return the tone
  if (responseMode === 'silent') {
    return randomTone;
  }
  
  // Combine the template and tone
  return `${randomTemplate} ${randomTone}`;
}

// Function to generate motivational quote by personality
export function generateMotivationalQuote(personality?: PersonalityType): string {
  if (personality && mentorQuotes[personality]) {
    const quotes = mentorQuotes[personality];
    return quotes[Math.floor(Math.random() * quotes.length)];
  }
  
  // If no personality specified, pick from all
  const allQuotes = Object.values(mentorQuotes).flat();
  return allQuotes[Math.floor(Math.random() * allQuotes.length)];
}

// Task creation quotes - when user creates a new task
export const taskCreationQuotes: Record<PersonalityType, string[]> = {
  strict: [
    "Good. You've set a target. Now execute without excuses.",
    "A task created is a promise made. Don't break it.",
    "The mission is set. Failure is not an option.",
    "You've committed. Now follow through or don't bother.",
    "This task defines your discipline. Prove yourself.",
  ],
  friendly: [
    "Awesome! You've got this! I believe in you! 🌟",
    "Great job setting a goal! Every step counts!",
    "Love to see you taking initiative! You're amazing!",
    "This is going to be great! I'm cheering for you!",
    "You're building something wonderful, one task at a time! 💪",
  ],
  brother: [
    "Alright, let's crush this one together, bro!",
    "New challenge accepted! Let's see what you've got!",
    "I see you putting in work! Keep that energy up!",
    "That's the spirit! Now let's make it happen!",
    "You and me, we're grinding together. Let's go!",
  ],
  father: [
    "I'm proud of you for taking this step. You've got this.",
    "Every great journey begins with a single task. Well done.",
    "You're building character with every challenge you accept.",
    "This is how growth happens. I believe in you completely.",
    "Setting goals shows wisdom. Now walk the path with patience.",
  ],
  commander: [
    "Mission parameters received. Prepare for execution.",
    "New objective logged. Commence operation immediately.",
    "Target acquired. You have your orders, soldier.",
    "Strategic objective set. Execute with precision.",
    "Mission briefing complete. Victory awaits the disciplined.",
  ],
  captain: [
    "Great initiative! This is what leaders do - they act!",
    "You're setting the pace for victory! The team's proud!",
    "Champions take on challenges. You're becoming one!",
    "That's leadership right there. Now show everyone how it's done!",
    "When you grow, we all grow. Let's make this count!",
  ],
  assistant: [
    "Task logged successfully. Tracking has begun.",
    "New objective added to queue. Optimizing your schedule.",
    "Data point recorded. Estimated completion: achievable.",
    "Task registered. I'll monitor your progress metrics.",
    "Objective catalogued. Ready to assist when needed.",
  ],
};

// Generate task creation quote
export function generateTaskCreationQuote(personality: PersonalityType, taskTitle?: string): string {
  const quotes = taskCreationQuotes[personality];
  const quote = quotes[Math.floor(Math.random() * quotes.length)];
  
  if (taskTitle) {
    return `"${taskTitle}" - ${quote}`;
  }
  return quote;
}

// Function to generate function-specific quote
export function generateFunctionQuote(mentorFunction: MentorFunction): string {
  const quotes = functionQuotes[mentorFunction];
  return quotes[Math.floor(Math.random() * quotes.length)];
}

// Get mentor personality info
export function getMentorPersonalityInfo(personality: PersonalityType) {
  return mentorPersonalityInfo[personality];
}

// Get all personality types with their info
export function getAllPersonalityTypes() {
  return Object.entries(mentorPersonalityInfo).map(([type, info]) => ({
    type: type as PersonalityType,
    ...info,
  }));
}
