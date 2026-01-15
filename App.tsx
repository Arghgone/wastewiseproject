
import React, { useState, useEffect, useCallback, useRef } from 'react';
import { PantryItem, ViewType, ImpactRecord, HouseholdProfile, CulturalContext, UserProfile } from './types';
import TopNav from './components/TopNav';
import SideNav from './components/SideNav';
import MobileNav from './components/MobileNav';
import PantryGrid from './components/PantryGrid';
import AddItemModal from './components/AddItemModal';
import ImpactDashboard from './components/ImpactDashboard';
import AlertsView from './components/AlertsView';
import InsightsView from './components/InsightsView';
import MoreView from './components/MoreView';
import WastePostMortemModal from './components/WastePostMortemModal';
import ItemDetailModal from './components/ItemDetailModal';
import OnboardingModal from './components/OnboardingModal';
import PortionPlanner from './components/PortionPlanner';
import SettingsModal from './components/SettingsModal';
import ProfileModal from './components/ProfileModal';
import ChatbotOverlay from './components/ChatbotOverlay';
import PendingItemsModal from './components/PendingItemsModal';
import { parseVoiceLog, getLeftoverRemix } from './services/geminiService';

const HOUSEHOLD_PROFILES: HouseholdProfile[] = [
  { id: 'urban_family', label: 'Urban Family', members: 4, description: 'Weekly bulk buying, high visibility risk.' },
  { id: 'working_couple', label: 'Working Couple', members: 2, description: 'Metro professionals, attention shift risk.' },
  { id: 'hostel_student', label: 'Hostel Student', members: 1, description: 'Irregular schedule, mood-based buying.' },
];

const INITIAL_ITEMS: PantryItem[] = [
  {
    id: '1', name: 'Fresh Dhaniya (Coriander)', category: 'Vegetables', expiryDate: new Date(Date.now() + 3600000 * 12).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Keep roots in water.', price: 20, waterImpact: 85, quantity: '1 bunch', imageUrls: [
      'https://images.unsplash.com/photo-1588877329975-b44a307f1631?w=500',
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500',
      'https://images.unsplash.com/photo-1466637574441-749b8f19452f?w=500',
      'https://images.unsplash.com/photo-1628773822503-930a7eaecf80?w=500',
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500'
    ], isBulk: false, status: 'critical', rescueRecipe: 'Dhaniya Chutney'
  },
  {
    id: '2', name: 'Leftover Dal Tadka', category: 'Prepared', expiryDate: new Date(Date.now() + 3600000 * 18).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Store in airtight container.', price: 80, waterImpact: 350, quantity: '2 servings', imageUrls: [
      'https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=500',
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500',
      'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500',
      'https://images.unsplash.com/photo-1574484284002-952d92456975?w=500',
      'https://images.unsplash.com/photo-1567337710282-00832b415979?w=500'
    ], isBulk: false, status: 'leftover', rescueRecipe: 'Dal Paratha'
  },
  {
    id: '3', name: 'Full Cream Milk', category: 'Dairy', expiryDate: new Date(Date.now() + 3600000 * 20).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Boil twice if it sours.', price: 33, waterImpact: 510, quantity: '500ml', imageUrls: [
      'https://images.unsplash.com/photo-1517448931760-9b4f0f5e6a14?w=500',
      'https://images.unsplash.com/photo-1600788886242-5c96aabe3757?w=500',
      'https://images.unsplash.com/photo-1628088062854-d1870b4553da?w=500',
      'https://images.unsplash.com/photo-1523473827533-2a64d0d36748?w=500'
    ], isBulk: false, status: 'critical', rescueRecipe: 'Paneer'
  },
  {
    id: '4', name: 'Brown Bread', category: 'Bakery', expiryDate: new Date(Date.now() + 86400000 * 1.5).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Freeze if not used in 2 days.', price: 50, waterImpact: 120, quantity: '1 pack', imageUrls: [
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
      'https://images.unsplash.com/photo-1549931319-a545dcf3bc73?w=500',
      'https://images.unsplash.com/photo-1598373182133-52452f7691ef?w=500',
      'https://images.unsplash.com/photo-1608198093002-ad4e005484ec?w=500',
      'https://images.unsplash.com/photo-1586444248879-bc604bc77005?w=500'
    ], isBulk: false, status: 'warning', rescueRecipe: 'Bread Upma'
  },
  {
    id: '5', name: 'Ripe Tomatoes', category: 'Vegetables', expiryDate: new Date(Date.now() + 86400000 * 2).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Store stems down.', price: 40, waterImpact: 50, quantity: '1kg', imageUrls: [
      'https://images.unsplash.com/photo-1592924357228-91a4daadcfea?w=500',
      'https://images.unsplash.com/photo-1561136594-7f68413baa99?w=500',
      'https://images.unsplash.com/photo-1558818498-28c1e002b655?w=500',
      'https://images.unsplash.com/photo-1582284540020-8acaf01f344a?w=500',
      'https://images.unsplash.com/photo-1546094096-0df4bcaaa337?w=500'
    ], isBulk: true, status: 'warning', rescueRecipe: 'Tomato Soup'
  },
  {
    id: '6', name: 'Aloo Gobhi Sabzi', category: 'Prepared', expiryDate: new Date(Date.now() + 3600000 * 10).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Makes great sandwich stuffing.', price: 120, waterImpact: 200, quantity: '1 bowl', imageUrls: [
      'https://images.unsplash.com/photo-1585937421612-70a008356fbe?w=500',
      'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500',
      'https://images.unsplash.com/photo-1574653853027-5382a3d23a15?w=500',
      'https://images.unsplash.com/photo-1455619452474-d2be8b1e70cd?w=500',
      'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500'
    ], isBulk: false, status: 'leftover', rescueRecipe: 'Gobhi Sandwich'
  },
  {
    id: '7', name: 'Spinach (Palak)', category: 'Vegetables', expiryDate: new Date(Date.now() + 86400000 * 1).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Remove yellow leaves.', price: 30, waterImpact: 70, quantity: '250g', imageUrls: [
      'https://images.unsplash.com/photo-1576045057995-568f588f82fb?w=500',
      'https://images.unsplash.com/photo-1574316071802-0d684efa7bf5?w=500',
      'https://images.unsplash.com/photo-1515543904379-3d757afe72e4?w=500',
      'https://images.unsplash.com/photo-1591981409067-5c8e8b4a2e1a?w=500',
      'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=500'
    ], isBulk: false, status: 'critical', rescueRecipe: 'Palak Paneer'
  },
  {
    id: '8', name: 'Basmati Rice', category: 'Grains', expiryDate: new Date(Date.now() + 86400000 * 30).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Keep in dry cool place.', price: 150, waterImpact: 2500, quantity: '5kg', imageUrls: [
      'https://images.unsplash.com/photo-1586201375761-83865001e31c?w=500',
      'https://images.unsplash.com/photo-1536304993881-ff6e9eefa2a6?w=500',
      'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500',
      'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=500',
      'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?w=500'
    ], isBulk: true, status: 'fresh'
  },
  {
    id: '9', name: 'Wheat Flour (Atta)', category: 'Grains', expiryDate: new Date(Date.now() + 86400000 * 45).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Store in steel tank.', price: 420, waterImpact: 3000, quantity: '10kg', imageUrls: [
      'https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?w=500',
      'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=500',
      'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=500',
      'https://images.unsplash.com/photo-1603569283847-aa295f0d016a?w=500',
      'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?w=500'
    ], isBulk: true, status: 'fresh'
  },
  {
    id: '10', name: 'Yogurt (Dahi)', category: 'Dairy', expiryDate: new Date(Date.now() + 86400000 * 4).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Use for marinades.', price: 90, waterImpact: 400, quantity: '200g', imageUrls: [
      'https://images.unsplash.com/photo-1488477181946-6428a0291777?w=500',
      'https://images.unsplash.com/photo-1476718406336-bb5a9690ee2a?w=500',
      'https://images.unsplash.com/photo-1557142046-c704a3adf364?w=500',
      'https://images.unsplash.com/photo-1563636619-e9107da5a1bb?w=500'
    ], isBulk: false, status: 'fresh'
  },
  {
    id: '11', name: 'Banana Bunch', category: 'Fruit', expiryDate: new Date(Date.now() + 86400000 * 2).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Separate from bunch.', price: 60, waterImpact: 150, quantity: '6 pieces', imageUrls: [
      'https://images.unsplash.com/photo-1571771894821-ad9902633647?w=500',
      'https://images.unsplash.com/photo-1481349518771-20055b2a7b24?w=500',
      'https://images.unsplash.com/photo-1603833665858-e61d17a86224?w=500',
      'https://images.unsplash.com/photo-1528825871115-3581a5387919?w=500',
      'https://images.unsplash.com/photo-1587132137056-bfbf0166836e?w=500'
    ], isBulk: false, status: 'warning', rescueRecipe: 'Banana Milkshake'
  },
  {
    id: '12', name: 'Paneer Block', category: 'Dairy', expiryDate: new Date(Date.now() + 86400000 * 2).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Keep submerged in water.', price: 110, waterImpact: 600, quantity: '200g', imageUrls: [
      'https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?w=500',
      'https://images.unsplash.com/photo-1631452180775-3cb57d9a7e8a?w=500',
      'https://images.unsplash.com/photo-1589927986089-35812388d1f4?w=500',
      'https://images.unsplash.com/photo-1628689469838-524a4a973b8e?w=500',
      'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?w=500'
    ], isBulk: false, status: 'warning', rescueRecipe: 'Paneer Bhurji'
  },
  {
    id: '13', name: 'Leftover White Rice', category: 'Prepared', expiryDate: new Date(Date.now() + 3600000 * 24).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Sprinkle water before heating.', price: 30, waterImpact: 450, quantity: '1 bowl', imageUrls: [
      'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=500',
      'https://images.unsplash.com/photo-1596560548464-f010549b84d7?w=500',
      'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500',
      'https://images.unsplash.com/photo-1516684732162-798a0062be99?w=500',
      'https://images.unsplash.com/photo-1594756202469-9ff9799b2e4e?w=500'
    ], isBulk: false, status: 'leftover', rescueRecipe: 'Lemon Rice'
  },
  {
    id: '14', name: 'Garlic', category: 'Vegetables', expiryDate: new Date(Date.now() + 86400000 * 15).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Keep in airy basket.', price: 40, waterImpact: 20, quantity: '250g', imageUrls: [
      'https://images.unsplash.com/photo-1540148426945-6cf22a6b2383?w=500',
      'https://images.unsplash.com/photo-1615485290382-441e4d049cb5?w=500',
      'https://images.unsplash.com/photo-1626078437273-47c193a97b50?w=500',
      'https://images.unsplash.com/photo-1587049633312-d628ae50a8ae?w=500',
      'https://images.unsplash.com/photo-1599490659213-e2b9527bd087?w=500'
    ], isBulk: false, status: 'fresh'
  },
  {
    id: '15', name: 'Fresh Eggs', category: 'Other', expiryDate: new Date(Date.now() + 86400000 * 7).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Check freshness in water.', price: 84, waterImpact: 2400, quantity: '12 pieces', imageUrls: [
      'https://images.unsplash.com/photo-1582722872445-44dc5f7e3c8f?w=500',
      'https://images.unsplash.com/photo-1498654077810-12c21d4d6dc3?w=500',
      'https://images.unsplash.com/photo-1491524062933-cb0289261700?w=500',
      'https://images.unsplash.com/photo-1587486913049-53fc88980cfc?w=500',
      'https://images.unsplash.com/photo-1598965675045-45c5e72c7d05?w=500'
    ], isBulk: true, status: 'fresh'
  },
  {
    id: '16', name: 'Whole Wheat Chapati', category: 'Bakery', expiryDate: new Date(Date.now() + 86400000 * 1).toISOString(), purchasedDate: new Date().toISOString(), tip: 'Store in insulated box with cloth.', price: 50, waterImpact: 40, quantity: '10 pieces', imageUrls: [
      'https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=500',
      'https://images.unsplash.com/photo-1626074353765-517a681e40be?w=500',
      'https://images.unsplash.com/photo-1604152135912-04a022e23696?w=500',
      'https://images.unsplash.com/photo-1567337710282-00832b415979?w=500',
      'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=500'
    ], isBulk: false, status: 'warning', rescueRecipe: 'Chapati Laddoo'
  }
];

const MOCK_IMPACT: ImpactRecord[] = [
  { date: new Date(Date.now() - 86400000 * 5).toISOString(), savedWater: 4500, wastedWater: 500, savedMoney: 850, wastedMoney: 120 },
  { date: new Date(Date.now() - 86400000 * 2).toISOString(), savedWater: 2200, wastedWater: 0, savedMoney: 340, wastedMoney: 0 },
];

const App: React.FC = () => {
  const [items, setItems] = useState<PantryItem[]>(INITIAL_ITEMS);
  const [currentView, setCurrentView] = useState<ViewType>('pantry');
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [isPlannerOpen, setIsPlannerOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [activeWasteItem, setActiveWasteItem] = useState<PantryItem | null>(null);
  const [selectedItemDetail, setSelectedItemDetail] = useState<PantryItem | null>(null);
  const [pendingItems, setPendingItems] = useState<PantryItem[] | null>(null);
  const [editTargetItem, setEditTargetItem] = useState<PantryItem | null>(null);
  const [darkMode, setDarkMode] = useState(true);
  const [impactRecords, setImpactRecords] = useState<ImpactRecord[]>(MOCK_IMPACT);
  const [profile, setProfile] = useState<HouseholdProfile>(HOUSEHOLD_PROFILES[0]);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('userProfile');
    return saved ? JSON.parse(saved) : null;
  });

  const [isRecording, setIsRecording] = useState(false);
  const [isProcessingVoice, setIsProcessingVoice] = useState(false);
  const [introFinished, setIntroFinished] = useState(false);

  const [chatbotPrompt, setChatbotPrompt] = useState<string | null>(null);

  const [culturalContext, setCulturalContext] = useState<CulturalContext>({
    season: 'Normal',
    festival: 'None',
    dietaryFilter: 'None'
  });

  const [onboardingCompleted, setOnboardingCompleted] = useState(() => {
    return localStorage.getItem('onboardingCompleted') === 'true';
  });

  // Reset scroll to top on view change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [currentView]);

  // Intro animation effect
  useEffect(() => {
    if (onboardingCompleted) {
      const timer = setTimeout(() => setIntroFinished(true), 2500);
      return () => clearTimeout(timer);
    }
  }, [onboardingCompleted]);

  // Scroll locking for modals
  useEffect(() => {
    const isAnyModalOpen = isModalOpen || isPlannerOpen || isSettingsOpen || isProfileOpen || activeWasteItem || selectedItemDetail || pendingItems || isProcessingVoice || isRecording || editTargetItem;
    if (isAnyModalOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
  }, [isModalOpen, isPlannerOpen, isSettingsOpen, isProfileOpen, activeWasteItem, selectedItemDetail, pendingItems, isProcessingVoice, isRecording, editTargetItem]);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  const handleAddItem = (newItem: PantryItem | PantryItem[]) => {
    if (Array.isArray(newItem)) {
      setPendingItems(newItem);
    } else {
      setItems(prev => {
        const exists = prev.find(i => i.id === newItem.id);
        if (exists) {
          return prev.map(i => i.id === newItem.id ? newItem : i);
        }
        return [newItem, ...prev];
      });
      setIsModalOpen(false);
      setEditTargetItem(null);
    }
  };

  const confirmPendingItems = (confirmed: PantryItem[]) => {
    setItems(prev => [...confirmed, ...prev]);
    setPendingItems(null);
    setIsModalOpen(false);
  };

  const startVoiceLog = useCallback(() => {
    const SpeechRecognition = (window as any).SpeechRecognition || (window as any).webkitSpeechRecognition;
    if (!SpeechRecognition) {
      alert("Voice recognition not supported in this browser.");
      return;
    }

    const recognition = new SpeechRecognition();
    recognition.lang = 'en-IN';
    recognition.interimResults = false;
    recognition.onstart = () => setIsRecording(true);
    recognition.onresult = async (event: any) => {
      const transcript = event.results[0][0].transcript;
      setIsProcessingVoice(true);
      try {
        const parsedItems = await parseVoiceLog(transcript);
        if (parsedItems.length > 0) {
          const newPantryItems: PantryItem[] = parsedItems.map(p => ({
            id: Math.random().toString(36).substr(2, 9),
            name: p.name,
            category: p.category,
            expiryDate: new Date(Date.now() + 86400000 * p.expiryDays).toISOString(),
            purchasedDate: new Date().toISOString(),
            tip: p.tip,
            price: p.price,
            waterImpact: p.waterImpact,
            quantity: p.quantity,
            imageUrls: [
              `https://images.unsplash.com/photo-1542838132-92c53300491e?auto=format&fit=crop&q=80&w=500&sig=${Math.random()}`,
              `https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=500&sig=${Math.random()}`,
              `https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=500&sig=${Math.random()}`,
              `https://images.unsplash.com/photo-1543362906-acfc16c67564?auto=format&fit=crop&q=80&w=500&sig=${Math.random()}`,
              `https://images.unsplash.com/photo-1506755855567-92ff770e8d30?auto=format&fit=crop&q=80&w=500&sig=${Math.random()}`
            ],
            isBulk: culturalContext.festival !== 'None',
            status: 'fresh',
            rescueRecipe: p.rescueRecipe
          }));
          setPendingItems(newPantryItems);
        }
      } catch (err) {
        console.error(err);
      } finally {
        setIsProcessingVoice(false);
      }
    };
    recognition.onend = () => setIsRecording(false);
    recognition.start();
  }, [culturalContext.festival]);

  const handleUseItem = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item) {
      setImpactRecords(prev => [...prev, {
        date: new Date().toISOString(),
        savedWater: item.waterImpact,
        wastedWater: 0,
        savedMoney: item.price,
        wastedMoney: 0,
      }]);
      setItems(prev => prev.filter(i => i.id !== id));
      setSelectedItemDetail(null);
    }
  };

  const handleRemix = async (item: PantryItem) => {
    const otherLeftovers = items.filter(i => i.status === 'leftover' && i.id !== item.id);
    const remix = await getLeftoverRemix([item.name, ...otherLeftovers.map(l => l.name)], culturalContext);
    setChatbotPrompt(`I have leftover ${item.name} and ${otherLeftovers.map(l => l.name).join(', ')}. Suggest a creative "Indian Remix" recipe.`);
    setSelectedItemDetail(null);
  };

  const startWasteReflection = (id: string) => {
    const item = items.find(i => i.id === id);
    if (item) {
      setSelectedItemDetail(null);
      setActiveWasteItem(item);
    }
  };

  const completeWasteLogging = (reason: string) => {
    if (activeWasteItem) {
      setImpactRecords(prev => [...prev, {
        date: new Date().toISOString(),
        savedWater: 0,
        wastedWater: activeWasteItem.waterImpact,
        savedMoney: 0,
        wastedMoney: activeWasteItem.price,
        reason
      }]);
      setItems(prev => prev.filter(i => i.id !== activeWasteItem.id));
      setActiveWasteItem(null);
    }
  };

  const completeOnboarding = (profile: UserProfile) => {
    setUserProfile(profile);
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setOnboardingCompleted(true);
    localStorage.setItem('onboardingCompleted', 'true');
  };

  const handleRecipeRequest = (itemName: string) => {
    setChatbotPrompt(`Give me an Indian rescue recipe for ${itemName} nearing its expiry. Consider ${culturalContext.season} season and ${culturalContext.festival} festival context.`);
    setSelectedItemDetail(null);
  };

  const handleEditItem = (item: PantryItem) => {
    setEditTargetItem(item);
  };

  return (
    <div className="min-h-screen bg-background-light dark:bg-background-dark text-slate-900 dark:text-slate-100 transition-colors duration-300 overflow-x-hidden selection:bg-primary selection:text-background-dark">
      {!onboardingCompleted && <OnboardingModal onComplete={completeOnboarding} />}

      {/* Intro Cloud Animation Overlay */}
      {onboardingCompleted && !introFinished && (
        <div className="fixed inset-0 z-[300] bg-white dark:bg-background-dark flex items-center justify-center animate-out fade-out duration-[2000ms] pointer-events-none">
          <div className="relative w-full h-full">
            {/* Cloud layers */}
            <div className="absolute inset-0 bg-primary/20 animate-pulse blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center animate-in zoom-in duration-1000">
              <div className="w-24 h-24 bg-primary rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                <span className="material-icons-outlined text-background-dark text-5xl">eco</span>
              </div>
              <h1 className="text-4xl font-black tracking-tighter">WasteWise</h1>
              <p className="text-slate-500 font-bold uppercase tracking-widest mt-2">Nourishing the Planet</p>
            </div>
          </div>
        </div>
      )}

      {/* Speak Now Overlay */}
      {isRecording && (
        <div className="fixed inset-0 z-[250] bg-background-dark/90 backdrop-blur-xl flex items-center justify-center">
          <div className="text-center animate-in zoom-in duration-300">
            <div className="w-32 h-32 bg-accent-red rounded-full flex items-center justify-center mx-auto mb-10 shadow-2xl animate-pulse ring-8 ring-accent-red/20">
              <span className="material-icons-outlined text-white text-6xl">mic</span>
            </div>
            <h2 className="text-4xl font-black text-white tracking-tighter mb-4">Listening...</h2>
            <p className="text-slate-400 text-xl font-bold italic">"Speak your grocery list clearly"</p>
          </div>
        </div>
      )}

      {isProcessingVoice && (
        <div className="fixed inset-0 z-[200] bg-background-dark/80 backdrop-blur-md flex items-center justify-center">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-xl font-black text-white">VMuff AI Processing...</p>
          </div>
        </div>
      )}

      <TopNav
        darkMode={darkMode}
        onToggleTheme={() => setDarkMode(!darkMode)}
        userProfile={userProfile}
        onSettingsClick={() => setIsSettingsOpen(true)}
        onProfileClick={() => setIsProfileOpen(true)}
      />
      <SideNav activeView={currentView} onViewChange={setCurrentView} />

      {/* Global Context Indicator Bar */}
      {(culturalContext.season !== 'Normal' || culturalContext.festival !== 'None' || culturalContext.dietaryFilter !== 'None') && (
        <div className="bg-primary/10 border-b border-primary/20 py-2 px-6 overflow-x-auto no-scrollbar md:pl-32 sticky top-20 z-40 backdrop-blur-md">
          <div className="max-w-7xl mx-auto flex items-center gap-6 whitespace-nowrap">
            {culturalContext.season !== 'Normal' && (
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-primary">
                <span className="material-icons-outlined text-sm">thunderstorm</span>
                {culturalContext.season} Guard Active
              </div>
            )}
            {culturalContext.festival !== 'None' && (
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-accent-orange">
                <span className="material-icons-outlined text-sm">celebration</span>
                {culturalContext.festival} Mode
              </div>
            )}
            {culturalContext.dietaryFilter !== 'None' && (
              <div className="flex items-center gap-2 text-[10px] font-black uppercase tracking-widest text-blue-400">
                <span className="material-icons-outlined text-sm">set_meal</span>
                {culturalContext.dietaryFilter} Filter Active
              </div>
            )}
          </div>
        </div>
      )}

      <main className={`max-w-7xl mx-auto px-6 py-12 pb-32 md:pb-12 md:pl-32 transition-all duration-1000 ${onboardingCompleted && !introFinished ? 'opacity-0 scale-95 blur-xl' : 'opacity-100 scale-100 blur-0'}`}>
        {currentView === 'pantry' && (
          <div className="animate-in fade-in duration-700 slide-in-from-bottom-4">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
              <div>
                <h1 className="text-6xl font-black mb-4 tracking-tighter">Your Pantry</h1>
                <p className="text-slate-500 dark:text-slate-400 text-lg">
                  Monitoring <span className="text-primary font-bold">{items.length} items</span> for {profile.label}.
                </p>
              </div>
              <div className="flex items-center gap-4 flex-wrap">
                <button
                  onClick={() => setIsPlannerOpen(true)}
                  className="bg-accent-orange hover:bg-yellow-500 text-background-dark font-black px-6 py-5 rounded-[24px] flex items-center gap-2 transition-all transform hover:scale-105 shadow-xl shadow-accent-orange/20"
                >
                  <span className="material-icons-outlined">restaurant</span>
                  Planner
                </button>
                <button
                  onClick={() => setIsModalOpen(true)}
                  className="bg-primary hover:bg-green-400 text-background-dark font-black px-8 py-5 rounded-[24px] flex items-center gap-3 transition-all transform hover:scale-105 shadow-2xl shadow-primary/30"
                >
                  <span className="material-icons-outlined">add</span>
                  New Entry
                </button>
                <button
                  onClick={startVoiceLog}
                  className={`group relative p-5 rounded-[24px] transition-all transform hover:scale-110 shadow-xl border flex items-center justify-center ${isRecording
                    ? 'bg-accent-red border-accent-red text-white animate-pulse'
                    : 'bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-primary'
                    }`}
                >
                  <span className="material-icons-outlined">{isRecording ? 'stop' : 'mic'}</span>
                </button>
              </div>
            </div>
            <PantryGrid items={items} onUse={handleUseItem} onWaste={startWasteReflection} onSelect={setSelectedItemDetail} onOpenAdd={() => setIsModalOpen(true)} onEdit={handleEditItem} />
          </div>
        )}

        {currentView === 'alerts' && (
          <div className="animate-in fade-in duration-700 slide-in-from-top-4">
            <AlertsView
              items={items}
              culturalContext={culturalContext}
              onUse={handleUseItem}
              onWaste={startWasteReflection}
              onRecipeRequest={handleRecipeRequest}
              onSmartAction={(id, action) => {
                if (action === 'donate') { setCurrentView('more'); alert("Check the NGO map!"); }
                else handleUseItem(id);
              }}
            />
          </div>
        )}

        {currentView === 'insights' && (
          <div className="animate-in fade-in duration-700 slide-in-from-top-4">
            <InsightsView />
          </div>
        )}
        {currentView === 'impact' && (
          <div className="animate-in fade-in duration-700 slide-in-from-top-4">
            <ImpactDashboard records={impactRecords} />
          </div>
        )}
        {currentView === 'more' && (
          <div className="animate-in fade-in duration-700 slide-in-from-top-4">
            <MoreView
              items={items}
              culturalContext={culturalContext}
              setCulturalContext={setCulturalContext}
              currentProfile={profile}
              onProfileChange={(id) => {
                const p = HOUSEHOLD_PROFILES.find(x => x.id === id);
                if (p) setProfile(p);
              }}
              darkMode={darkMode}
              onToggleTheme={() => setDarkMode(!darkMode)}
            />
          </div>
        )}
      </main>

      <MobileNav activeView={currentView} onViewChange={setCurrentView} />

      {(isModalOpen || editTargetItem) && <AddItemModal editItem={editTargetItem} onClose={() => { setIsModalOpen(false); setEditTargetItem(null); }} onAdd={handleAddItem} context={culturalContext} />}
      {isPlannerOpen && <PortionPlanner onClose={() => setIsPlannerOpen(false)} onDonate={() => { setIsPlannerOpen(false); setCurrentView('more'); }} />}
      {isSettingsOpen && (
        <SettingsModal
          onClose={() => setIsSettingsOpen(false)}
          darkMode={darkMode}
          onToggleTheme={() => setDarkMode(!darkMode)}
          currentHousehold={profile}
          onHouseholdChange={(id) => {
            const p = HOUSEHOLD_PROFILES.find(x => x.id === id);
            if (p) setProfile(p);
          }}
        />
      )}
      {isProfileOpen && (
        <ProfileModal
          onClose={() => setIsProfileOpen(false)}
          userProfile={userProfile}
          onProfileUpdate={(p) => {
            setUserProfile(p);
            localStorage.setItem('userProfile', JSON.stringify(p));
          }}
        />
      )}

      {selectedItemDetail && (
        <ItemDetailModal
          item={selectedItemDetail}
          onClose={() => setSelectedItemDetail(null)}
          onUse={handleUseItem}
          onWaste={startWasteReflection}
          onRecipeRequest={handleRecipeRequest}
          onRemix={selectedItemDetail.status === 'leftover' ? () => handleRemix(selectedItemDetail) : undefined}
        />
      )}

      {activeWasteItem && (
        <WastePostMortemModal
          item={activeWasteItem}
          onConfirm={completeWasteLogging}
          onCancel={() => setActiveWasteItem(null)}
        />
      )}

      {pendingItems && (
        <PendingItemsModal
          items={pendingItems}
          onConfirm={confirmPendingItems}
          onCancel={() => setPendingItems(null)}
        />
      )}

      {onboardingCompleted && (
        <ChatbotOverlay
          userProfile={userProfile}
          externalPrompt={chatbotPrompt}
          onHandled={() => setChatbotPrompt(null)}
        />
      )}
    </div>
  );
};

export default App;
