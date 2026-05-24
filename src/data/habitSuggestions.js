export const habitSuggestions = {
  physical: [
    { name: "Morning workout",    icon: "Dumbbell",       color: "#16a34a", type: "binary",      difficulty: "medium", why: "Build physical strength and mental toughness." },
    { name: "Walk 10,000 steps",  icon: "Footprints",     color: "#16a34a", type: "quantified",  target: 10000, unit: "steps", difficulty: "easy", why: "Movement is medicine." },
    { name: "No junk food",       icon: "Apple",          color: "#d97706", type: "binary",      difficulty: "medium", why: "Discipline in small choices builds discipline everywhere." },
    { name: "Cold shower",        icon: "Droplets",       color: "#0891b2", type: "binary",      difficulty: "hard",   why: "Builds resilience. Shocks the nervous system into alertness." },
    { name: "Stretch 10 minutes", icon: "Waves",          color: "#7c3aed", type: "binary",      difficulty: "easy",   why: "Mobility today is freedom tomorrow." },
  ],
  mental: [
    { name: "Meditate 10 min",         icon: "Brain",    color: "#7c3aed", type: "binary",     difficulty: "easy",   why: "Silence is the loudest teacher." },
    { name: "Journaling",              icon: "Pencil",   color: "#16a34a", type: "binary",     difficulty: "easy",   why: "Writing your thoughts is thinking at a deeper level." },
    { name: "Digital detox 1h",        icon: "PhoneOff", color: "#d97706", type: "binary",     difficulty: "medium", why: "Your attention is your most valuable resource." },
    { name: "Gratitude list",          icon: "Heart",    color: "#22c55e", type: "binary",     difficulty: "easy",   why: "What you focus on expands." },
    { name: "No social media before noon", icon: "EyeOff", color: "#d97706", type: "binary",  difficulty: "medium", why: "Protect your peak hours." },
  ],
  learning: [
    { name: "Read 20 pages",      icon: "BookOpen",       color: "#16a34a", type: "quantified", target: 20,  unit: "pages",   difficulty: "easy",   why: "One book per month. 12 books a year. Compounding knowledge." },
    { name: "Study 1 hour",       icon: "GraduationCap",  color: "#7c3aed", type: "quantified", target: 60,  unit: "minutes", difficulty: "medium", why: "Show up to class even when class isn't scheduled." },
    { name: "Practice coding",    icon: "Code",           color: "#0891b2", type: "binary",     difficulty: "medium", why: "The craft only improves through repetition." },
    { name: "Learn one new thing",icon: "Lightbulb",      color: "#16a34a", type: "binary",     difficulty: "easy",   why: "Curiosity is the engine of growth." },
    { name: "Flashcard review",   icon: "Layers",         color: "#d97706", type: "binary",     difficulty: "easy",   why: "Spaced repetition is the most efficient way to retain knowledge." },
  ],
  sleep: [
    { name: "In bed by 11pm",       icon: "Moon",       color: "#7c3aed", type: "binary",     difficulty: "medium", why: "Sleep is the foundation. Everything else depends on it." },
    { name: "No screens after 10pm",icon: "MonitorOff", color: "#0891b2", type: "binary",     difficulty: "medium", why: "Blue light steals your melatonin." },
    { name: "8 hours sleep",        icon: "Bed",        color: "#16a34a", type: "quantified", target: 8, unit: "hours", difficulty: "easy", why: "Elite performance requires elite recovery." },
    { name: "Wake at 6am",          icon: "Sunrise",    color: "#d97706", type: "binary",     difficulty: "hard",   why: "Own the morning. Own the day." },
    { name: "Wind-down routine",    icon: "Wind",       color: "#7c3aed", type: "binary",     difficulty: "easy",   why: "How you end your day determines how you start the next." },
  ],
  nutrition: [
    { name: "Drink 2L water",   icon: "Droplets",   color: "#0891b2", type: "quantified", target: 2,  unit: "liters", difficulty: "easy",   why: "Hydration is the foundation of clarity." },
    { name: "Eat vegetables",   icon: "Leaf",       color: "#22c55e", type: "binary",     difficulty: "easy",   why: "Fuel your body like a machine that matters." },
    { name: "No sugar today",   icon: "X",          color: "#dc2626", type: "binary",     difficulty: "hard",   why: "The hardest addictions are the ones disguised as normal." },
    { name: "Cook at home",     icon: "Utensils",   color: "#d97706", type: "binary",     difficulty: "medium", why: "Know exactly what you're putting in your body." },
    { name: "Track calories",   icon: "BarChart2",  color: "#16a34a", type: "binary",     difficulty: "medium", why: "What gets measured gets managed." },
  ],
};

export const focusAreas = [
  { key: "physical",   label: "Physical",   icon: "Dumbbell",      description: "Fitness, movement, body" },
  { key: "mental",     label: "Mental",     icon: "Brain",         description: "Mindfulness, clarity, focus" },
  { key: "learning",   label: "Learning",   icon: "BookOpen",      description: "Reading, studying, skills" },
  { key: "sleep",      label: "Sleep",      icon: "Moon",          description: "Rest, recovery, routines" },
  { key: "nutrition",  label: "Nutrition",  icon: "Apple",         description: "Food, hydration, energy" },
];

export default habitSuggestions;
