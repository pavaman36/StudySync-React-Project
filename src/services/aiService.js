/**
 * AI Assistant Chatbot Service
 * Simulates a highly-capable study coach analyzing active tasks & habits to deliver advice.
 */
export async function getAICoachReply(message, context = {}) {
  // Simulate network delay for realism
  await new Promise(resolve => setTimeout(resolve, 1200));

  const msg = message.toLowerCase();

  // Basic context parsing
  const tasksCount = context.tasks ? context.tasks.filter(t => !t.isCompleted).length : 0;
  const habitsCount = context.habits ? context.habits.length : 0;

  // Custom prompt matching
  if (msg.includes('schedule') || msg.includes('plan') || msg.includes('tasks') || msg.includes('todo')) {
    return `### 📅 Study Schedule Analysis
Based on your planning logs, you currently have **${tasksCount} pending study tasks**. 

Here is my recommendation:
1. **High Priority First**: Attack your high-priority items using **25-minute Pomodoro intervals**.
2. **Break it Down**: If any tasks feel too large, split them into sub-tasks (e.g. read 5 pages, write outline).
3. **Consolidate**: Dedicate a single continuous block of 2 hours today to clear the backlog.

Would you like to draft a detailed hour-by-hour schedule for your top tasks?`;
  }

  if (msg.includes('habit') || msg.includes('streak') || msg.includes('routine')) {
    return `### 🔥 Habit & Routine Strategy
You are currently tracking **${habitsCount} habits**! Continuous habit loops are the absolute key to student excellence.

*StudySync AI Coaching Tips:*
- **Habit Stacking**: Attach a new habit to an existing one (e.g. *"Directly after I close my Chemistry book, I will complete a 5-minute journal entry"*).
- **Start Ridiculously Small**: Focus on consistency rather than load. Doing 5 pushups daily is better than 100 once a week.
- **Track immediately**: Checking off habit rings on your StudySync console boosts dopamine and secures the streak!`;
  }

  if (msg.includes('timer') || msg.includes('pomodoro') || msg.includes('focus') || msg.includes('distract')) {
    return `### ⏱️ Pomodoro & Focus Mastery
If you are struggling with distractions, here is a highly effective scientific study system:

1. **Eliminate Sensory Cues**: Turn off notifications, close unrelated tabs, and place your phone in another room.
2. **Set a Clear Session Goal**: Never start a timer without a micro-goal (e.g., *"I will write the introduction paragraph during these 25 minutes"*).
3. **Active Breaks**: During your 5-minute break, stand up, stretch, or drink water. Do not check social media as it prevents cognitive reset!`;
  }

  if (msg.includes('exam') || msg.includes('test') || msg.includes('studying') || msg.includes('memor')) {
    return `### 🧠 Scientific Exam Preparation Strategies
To prepare efficiently, bypass simple re-reading and leverage active recall methods:

- **Active Recall**: Close your notes and write out everything you can remember from scratch. Correct mistakes in red ink.
- **Spaced Repetition**: Review the material at expanding intervals (1 day, 3 days, 1 week, 2 weeks).
- **Feynman Technique**: Explain a complex concept in plain, simple terms as if you were teaching a child. This quickly exposes gaps in your comprehension!`;
  }

  // Suggestion fallbacks
  return `### Hello! I am your StudySync AI Coach. 👋
I am here to analyze your study patterns, planners, and habits to build custom schedules.

Here are some suggested topics we can discuss:
* *"Analyze my study schedule"*
* *"How can I improve my daily habits?"*
* *"What is the best way to prepare for exams?"*
* *"How should I optimize my Pomodoro focus sessions?"*

What can I help you accomplish today?`;
}
