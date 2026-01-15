
export interface UserProfile {
  name: string;
  avatar: 'male' | 'female' | 'anonymous';
  isAnonymous: boolean;
}

export interface PantryItem {
  id: string;
  name: string;
  category: string;
  expiryDate: string;
  purchasedDate: string;
  tip: string;
  price: number;
  waterImpact: number;
  quantity: string;
  imageUrls: string[]; // Updated from imageUrl to imageUrls
  isBulk: boolean;
  status: 'fresh' | 'warning' | 'critical' | 'leftover';
  rescueRecipe?: string;
  remixSuggestion?: string;
  reasonForWaste?: string;
}

export interface ImpactRecord {
  date: string;
  savedWater: number;
  wastedWater: number;
  savedMoney: number;
  wastedMoney: number;
  reason?: string;
}

export type ViewType = 'pantry' | 'insights' | 'alerts' | 'impact' | 'more';

export type Season = 'Normal' | 'Monsoon' | 'Summer' | 'Winter';
export type Festival = 'None' | 'Diwali' | 'Wedding' | 'Navratri';
export type DietaryFilter = 'None' | 'No Onion-Garlic' | 'Pure Veg';

export interface CulturalContext {
  season: Season;
  festival: Festival;
  dietaryFilter: DietaryFilter;
}

export interface HouseholdProfile {
  id: string;
  label: string;
  members: number | string;
  description: string;
}

export interface WastePattern {
  id: string;
  title: string;
  description: string;
  icon: string;
  color: string;
  advice: string;
}
