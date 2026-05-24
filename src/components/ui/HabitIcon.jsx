import {
  Dumbbell, Footprints, Apple, Droplets, Waves,
  Brain, BookOpen, PhoneOff, Heart, EyeOff,
  GraduationCap, Code, Lightbulb, Layers,
  Moon, MonitorOff, Sunrise, Wind,
  Leaf, X, Utensils, BarChart2,
  Flame, Zap, Target, Timer, Pencil,
  Music, Palette, Coffee, Activity, Shield,
  Star, CheckCircle, TrendingUp, Award,
  Bike, PersonStanding, Salad, Bed,
} from 'lucide-react';

const ICON_MAP = {
  Dumbbell, Footprints, Apple, Droplets, Waves,
  Brain, BookOpen, PhoneOff, Heart, EyeOff,
  GraduationCap, Code, Lightbulb, Layers,
  Moon, MonitorOff, Sunrise, Wind,
  Leaf, X, Utensils, BarChart2,
  Flame, Zap, Target, Timer, Pencil,
  Music, Palette, Coffee, Activity, Shield,
  Star, CheckCircle, TrendingUp, Award,
  Bike, PersonStanding, Salad, Bed,
};

export const ICON_NAMES = Object.keys(ICON_MAP);

export function HabitIcon({ name, size = 20, color = 'currentColor', strokeWidth = 1.8 }) {
  const Icon = ICON_MAP[name];
  if (!Icon) return <Target size={size} color={color} strokeWidth={strokeWidth} />;
  return <Icon size={size} color={color} strokeWidth={strokeWidth} />;
}

export default HabitIcon;
