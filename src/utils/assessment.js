// Rule-based assessment scoring engine
export const DIMENSIONS = {
  CREATIVITY: 'creativity',
  LOGIC: 'logic',
  TEAMWORK: 'teamwork',
  LEADERSHIP: 'leadership',
  TECHNICAL: 'technical',
  COMMUNICATION: 'communication',
  ANALYTICAL: 'analytical',
};

// Career role weights per dimension (0-1, sums to 1 per role)
export const CAREER_WEIGHTS = {
  'Frontend Developer': {
    [DIMENSIONS.TECHNICAL]: 0.40,
    [DIMENSIONS.CREATIVITY]: 0.30,
    [DIMENSIONS.LOGIC]: 0.30,
  },
  'Backend Developer': {
    [DIMENSIONS.TECHNICAL]: 0.50,
    [DIMENSIONS.LOGIC]: 0.30,
    [DIMENSIONS.ANALYTICAL]: 0.20,
  },
  'Full Stack Developer': {
    [DIMENSIONS.TECHNICAL]: 0.40,
    [DIMENSIONS.LOGIC]: 0.30,
    [DIMENSIONS.CREATIVITY]: 0.15,
    [DIMENSIONS.ANALYTICAL]: 0.15,
  },
  'Data Analyst': {
    [DIMENSIONS.ANALYTICAL]: 0.45,
    [DIMENSIONS.LOGIC]: 0.30,
    [DIMENSIONS.COMMUNICATION]: 0.25,
  },
  'UX Designer': {
    [DIMENSIONS.CREATIVITY]: 0.50,
    [DIMENSIONS.COMMUNICATION]: 0.30,
    [DIMENSIONS.TEAMWORK]: 0.20,
  },
  'Product Manager': {
    [DIMENSIONS.LEADERSHIP]: 0.40,
    [DIMENSIONS.COMMUNICATION]: 0.35,
    [DIMENSIONS.TEAMWORK]: 0.25,
  },
  'DevOps Engineer': {
    [DIMENSIONS.TECHNICAL]: 0.45,
    [DIMENSIONS.LOGIC]: 0.35,
    [DIMENSIONS.ANALYTICAL]: 0.20,
  },
  'Data Scientist': {
    [DIMENSIONS.ANALYTICAL]: 0.40,
    [DIMENSIONS.TECHNICAL]: 0.30,
    [DIMENSIONS.LOGIC]: 0.30,
  },
  'Cloud Architect': {
    [DIMENSIONS.TECHNICAL]: 0.50,
    [DIMENSIONS.ANALYTICAL]: 0.30,
    [DIMENSIONS.LEADERSHIP]: 0.20,
  },
};

export const scoreAssessment = (answers) => {
  // answers: { questionId: answerValue (1-4) }
  const questions = getQuestions();
  const dimensionTotals = {};
  const dimensionCounts = {};

  questions.forEach((q) => {
    const answer = answers[q.id];
    if (answer === undefined) return;
    const dim = q.dimension;
    if (!dimensionTotals[dim]) {
      dimensionTotals[dim] = 0;
      dimensionCounts[dim] = 0;
    }
    dimensionTotals[dim] += answer;
    dimensionCounts[dim] += 1;
  });

  // Normalize each dimension to 0-100
  const normalizedScores = {};
  Object.keys(dimensionTotals).forEach((dim) => {
    const max = dimensionCounts[dim] * 4;
    normalizedScores[dim] = Math.round((dimensionTotals[dim] / max) * 100);
  });

  // Calculate match % per career
  const careerScores = {};
  Object.entries(CAREER_WEIGHTS).forEach(([career, weights]) => {
    let total = 0;
    let weightSum = 0;
    Object.entries(weights).forEach(([dim, weight]) => {
      const score = normalizedScores[dim] || 50;
      total += score * weight;
      weightSum += weight;
    });
    careerScores[career] = Math.round(total / weightSum);
  });

  // Sort and return top 3
  const sorted = Object.entries(careerScores)
    .sort((a, b) => b[1] - a[1])
    .slice(0, 3)
    .map(([career, score]) => ({ career, score }));

  return { sorted, dimensionScores: normalizedScores };
};

export const getQuestions = () => ASSESSMENT_QUESTIONS;

export const ASSESSMENT_QUESTIONS = [
  // CREATIVITY (5)
  {
    id: 'q1',
    dimension: DIMENSIONS.CREATIVITY,
    text: 'When facing a problem, I prefer to find unique and unconventional solutions.',
    options: ['Strongly Disagree', 'Disagree', 'Agree', 'Strongly Agree'],
  },
  {
    id: 'q2',
    dimension: DIMENSIONS.CREATIVITY,
    text: 'I enjoy designing visual layouts, color schemes, or user interfaces.',
    options: ['Not at all', 'Somewhat', 'Mostly', 'Absolutely'],
  },
  {
    id: 'q3',
    dimension: DIMENSIONS.CREATIVITY,
    text: 'I often come up with creative ideas during brainstorming sessions.',
    options: ['Rarely', 'Sometimes', 'Often', 'Always'],
  },
  {
    id: 'q4',
    dimension: DIMENSIONS.CREATIVITY,
    text: 'I am drawn to roles that involve artistic or visual expression.',
    options: ['Not interested', 'Slightly', 'Moderately', 'Very much'],
  },
  {
    id: 'q5',
    dimension: DIMENSIONS.CREATIVITY,
    text: 'I enjoy experimenting with new tools or techniques even without guidance.',
    options: ['Never', 'Rarely', 'Often', 'Always'],
  },
  // LOGIC (7)
  {
    id: 'q6',
    dimension: DIMENSIONS.LOGIC,
    text: 'I enjoy solving puzzles, math problems, or logical challenges.',
    options: ['Not at all', 'A little', 'Quite a bit', 'Very much'],
  },
  {
    id: 'q7',
    dimension: DIMENSIONS.LOGIC,
    text: 'When reading code, I can quickly understand how it works.',
    options: ['Never tried', 'With difficulty', 'Fairly well', 'Easily'],
  },
  {
    id: 'q8',
    dimension: DIMENSIONS.LOGIC,
    text: 'I prefer structured approaches to problem-solving over intuition.',
    options: ['Prefer intuition', 'Balanced', 'Mostly structured', 'Always structured'],
  },
  {
    id: 'q9',
    dimension: DIMENSIONS.LOGIC,
    text: 'Debugging or identifying errors in systems comes naturally to me.',
    options: ['Struggle a lot', 'With help', 'Fairly comfortable', 'Very comfortable'],
  },
  {
    id: 'q10',
    dimension: DIMENSIONS.LOGIC,
    text: 'I enjoy activities that require step-by-step reasoning.',
    options: ['Dislike', 'Neutral', 'Like', 'Love'],
  },
  {
    id: 'q11',
    dimension: DIMENSIONS.LOGIC,
    text: 'I can identify logical flaws or gaps in arguments quickly.',
    options: ['Rarely', 'Sometimes', 'Usually', 'Always'],
  },
  {
    id: 'q12',
    dimension: DIMENSIONS.LOGIC,
    text: 'I prefer working with clear, well-defined rules and constraints.',
    options: ['Prefer ambiguity', 'Somewhat', 'Mostly', 'Strongly prefer rules'],
  },
  // TEAMWORK (5)
  {
    id: 'q13',
    dimension: DIMENSIONS.TEAMWORK,
    text: 'I thrive when collaborating with a team rather than working alone.',
    options: ['Prefer solo', 'Sometimes team', 'Usually team', 'Always team'],
  },
  {
    id: 'q14',
    dimension: DIMENSIONS.TEAMWORK,
    text: 'I actively contribute to group discussions and team meetings.',
    options: ['Rarely', 'Sometimes', 'Often', 'Always'],
  },
  {
    id: 'q15',
    dimension: DIMENSIONS.TEAMWORK,
    text: 'I find it easy to adapt my work style to fit team needs.',
    options: ['Very difficult', 'Somewhat difficult', 'Easy', 'Very easy'],
  },
  {
    id: 'q16',
    dimension: DIMENSIONS.TEAMWORK,
    text: 'I enjoy mentoring or helping teammates learn new skills.',
    options: ['Not at all', 'Occasionally', 'Often', 'Always'],
  },
  {
    id: 'q17',
    dimension: DIMENSIONS.TEAMWORK,
    text: 'I can handle conflicts within a team constructively.',
    options: ['Struggle greatly', 'With difficulty', 'Fairly well', 'Very well'],
  },
  // LEADERSHIP (6)
  {
    id: 'q18',
    dimension: DIMENSIONS.LEADERSHIP,
    text: 'I naturally take charge when a group lacks direction.',
    options: ['Never', 'Rarely', 'Often', 'Always'],
  },
  {
    id: 'q19',
    dimension: DIMENSIONS.LEADERSHIP,
    text: 'I am comfortable making decisions that affect others.',
    options: ['Very uncomfortable', 'Somewhat', 'Comfortable', 'Very comfortable'],
  },
  {
    id: 'q20',
    dimension: DIMENSIONS.LEADERSHIP,
    text: 'I can motivate others to stay on track toward a shared goal.',
    options: ['Cannot do this', 'Sometimes', 'Usually', 'Consistently'],
  },
  {
    id: 'q21',
    dimension: DIMENSIONS.LEADERSHIP,
    text: 'I enjoy creating strategies and planning for long-term outcomes.',
    options: ['Dislike', 'Neutral', 'Enjoy', 'Strongly enjoy'],
  },
  {
    id: 'q22',
    dimension: DIMENSIONS.LEADERSHIP,
    text: 'I have organized or led projects, events, or teams before.',
    options: ['Never', 'Once or twice', 'Several times', 'Many times'],
  },
  {
    id: 'q23',
    dimension: DIMENSIONS.LEADERSHIP,
    text: 'I can clearly communicate a vision and inspire others to follow it.',
    options: ['Not able', 'With difficulty', 'Usually', 'Easily'],
  },
  // TECHNICAL INTEREST (7)
  {
    id: 'q24',
    dimension: DIMENSIONS.TECHNICAL,
    text: 'I enjoy learning how software systems are built and maintained.',
    options: ['Not interested', 'Slightly', 'Interested', 'Very interested'],
  },
  {
    id: 'q25',
    dimension: DIMENSIONS.TECHNICAL,
    text: 'I am comfortable reading or writing code in any language.',
    options: ['Not at all', 'Beginner', 'Intermediate', 'Advanced'],
  },
  {
    id: 'q26',
    dimension: DIMENSIONS.TECHNICAL,
    text: 'I enjoy building or tinkering with technical tools and systems.',
    options: ['Not at all', 'Sometimes', 'Often', 'Always'],
  },
  {
    id: 'q27',
    dimension: DIMENSIONS.TECHNICAL,
    text: 'I keep up with technology trends and new frameworks.',
    options: ['Never', 'Occasionally', 'Regularly', 'Constantly'],
  },
  {
    id: 'q28',
    dimension: DIMENSIONS.TECHNICAL,
    text: 'I enjoy automating repetitive tasks using scripts or tools.',
    options: ['Not interested', 'Slightly', 'Moderately', 'Very much'],
  },
  {
    id: 'q29',
    dimension: DIMENSIONS.TECHNICAL,
    text: 'Setting up servers, databases, or infrastructure interests me.',
    options: ['Not at all', 'A little', 'Moderately', 'Very much'],
  },
  {
    id: 'q30',
    dimension: DIMENSIONS.TECHNICAL,
    text: 'I enjoy working on backend logic more than frontend interfaces.',
    options: ['Prefer frontend', 'No preference', 'Lean backend', 'Strongly backend'],
  },
  // COMMUNICATION (5)
  {
    id: 'q31',
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I can explain complex topics clearly to non-technical audiences.',
    options: ['Cannot', 'With effort', 'Usually', 'Easily'],
  },
  {
    id: 'q32',
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I enjoy writing documentation, reports, or user-facing content.',
    options: ['Dislike', 'Neutral', 'Enjoy', 'Love'],
  },
  {
    id: 'q33',
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I prefer presenting ideas verbally rather than in writing.',
    options: ['Prefer writing', 'No preference', 'Lean verbal', 'Strongly verbal'],
  },
  {
    id: 'q34',
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I actively listen and incorporate feedback from others.',
    options: ['Rarely', 'Sometimes', 'Usually', 'Always'],
  },
  {
    id: 'q35',
    dimension: DIMENSIONS.COMMUNICATION,
    text: 'I can negotiate or advocate for ideas with stakeholders.',
    options: ['Very uncomfortable', 'Uncomfortable', 'Comfortable', 'Very comfortable'],
  },
  // ANALYTICAL (4)
  {
    id: 'q36',
    dimension: DIMENSIONS.ANALYTICAL,
    text: 'I enjoy analyzing data to discover hidden patterns and insights.',
    options: ['Not at all', 'A little', 'Quite a bit', 'Love it'],
  },
  {
    id: 'q37',
    dimension: DIMENSIONS.ANALYTICAL,
    text: 'I am comfortable working with spreadsheets, charts, and data tables.',
    options: ['Very uncomfortable', 'Somewhat', 'Comfortable', 'Very comfortable'],
  },
  {
    id: 'q38',
    dimension: DIMENSIONS.ANALYTICAL,
    text: 'I make decisions based on data rather than gut feeling.',
    options: ['Always gut', 'Mostly gut', 'Mostly data', 'Always data'],
  },
  {
    id: 'q39',
    dimension: DIMENSIONS.ANALYTICAL,
    text: 'I enjoy measuring outcomes and optimizing processes based on metrics.',
    options: ['Not interested', 'Slightly', 'Moderately', 'Very much'],
  },
];
