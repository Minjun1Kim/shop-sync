// Mock data for Loblaws Wrapped feature
export interface ShoppingData {
  user: {
    name: string;
    totalSpent: number;
    totalTrips: number;
    pointsEarned: number;
    memberSince: string;
  };
  monthlySpending: Array<{
    month: string;
    amount: number;
    trips: number;
  }>;
  categories: Array<{
    name: string;
    emoji: string;
    amount: number;
    percentage: number;
    items: string[];
  }>;
  shoppingPatterns: {
    favoriteDay: string;
    favoriteTime: string;
    averageTrip: number;
    longestStreak: number;
  };
  achievements: Array<{
    id: string;
    title: string;
    description: string;
    emoji: string;
    unlocked: boolean;
    date?: string;
  }>;
  topProducts: Array<{
    name: string;
    category: string;
    purchases: number;
    amount: number;
  }>;
  stores: Array<{
    name: string;
    visits: number;
    percentage: number;
  }>;
  savings: {
    totalSaved: number;
    couponsUsed: number;
    dealsClaimed: number;
  };
  gamification: {
    currentChallenge: {
      name: string;
      description: string;
      progress: { current: number; target: number };
      reward: string;
      daysLeft: number;
      icon: string;
    };
    nextChallenge: {
      name: string;
      description: string;
      reward: string;
      startsIn: number;
      icon: string;
    };
    streaks: {
      healthyShopping: { current: number; best: number; target: number };
      weeklyVisits: { current: number; target: number };
    };
    upcomingRewards: Array<{
      name: string;
      type: string;
      date: string;
    }>;
    achievements: {
      recentlyUnlocked: Array<{
        name: string;
        icon: string;
        unlockedDate: string;
      }>;
      almostUnlocked: Array<{
        name: string;
        icon: string;
        progress: number;
        requirement: string;
      }>;
    };
    weeklyWrapped: {
      nextAvailable: number;
      weeklyTheme: string;
      preview: string;
    };
  };
}

export const mockShoppingData: ShoppingData = {
  user: {
    name: "Alex Chen",
    totalSpent: 2847.50,
    totalTrips: 127,
    pointsEarned: 28470,
    memberSince: "2022-03-15"
  },
  monthlySpending: [
    { month: "Jan", amount: 245.80, trips: 12 },
    { month: "Feb", amount: 198.45, trips: 9 },
    { month: "Mar", amount: 267.30, trips: 11 },
    { month: "Apr", amount: 289.75, trips: 13 },
    { month: "May", amount: 312.20, trips: 14 },
    { month: "Jun", amount: 298.90, trips: 12 },
    { month: "Jul", amount: 334.50, trips: 15 },
    { month: "Aug", amount: 287.65, trips: 11 },
    { month: "Sep", amount: 256.80, trips: 10 },
    { month: "Oct", amount: 278.45, trips: 12 },
    { month: "Nov", amount: 342.70, trips: 16 },
    { month: "Dec", amount: 234.95, trips: 11 }
  ],
  categories: [
    {
      name: "Fresh Produce",
      emoji: "🥬",
      amount: 968.05,
      percentage: 34,
      items: ["Bananas", "Spinach", "Tomatoes", "Apples", "Carrots"]
    },
    {
      name: "Dairy & Eggs",
      emoji: "🥛",
      amount: 512.55,
      percentage: 18,
      items: ["Milk", "Greek Yogurt", "Free-Range Eggs", "Cheese"]
    },
    {
      name: "Meat & Seafood",
      emoji: "🍖",
      amount: 455.60,
      percentage: 16,
      items: ["Chicken Breast", "Salmon", "Ground Turkey", "Shrimp"]
    },
    {
      name: "Pantry Staples",
      emoji: "🍞",
      amount: 398.25,
      percentage: 14,
      items: ["Whole Grain Bread", "Rice", "Pasta", "Olive Oil"]
    },
    {
      name: "Snacks & Treats",
      emoji: "🍿",
      amount: 284.75,
      percentage: 10,
      items: ["Almonds", "Dark Chocolate", "Crackers", "Granola Bars"]
    },
    {
      name: "Household",
      emoji: "🧽",
      amount: 228.30,
      percentage: 8,
      items: ["Laundry Detergent", "Paper Towels", "Dish Soap"]
    }
  ],
  shoppingPatterns: {
    favoriteDay: "Saturday",
    favoriteTime: "10:30 AM",
    averageTrip: 22.42,
    longestStreak: 12
  },
  achievements: [
    {
      id: "early_bird",
      title: "Early Bird",
      description: "Shopped before 8 AM five times",
      emoji: "🌅",
      unlocked: true,
      date: "2024-03-15"
    },
    {
      id: "green_thumb",
      title: "Green Thumb",
      description: "Bought fresh produce 50 times",
      emoji: "🌱",
      unlocked: true,
      date: "2024-07-22"
    },
    {
      id: "streak_master",
      title: "Streak Master",
      description: "Shopped 12 weeks in a row",
      emoji: "🔥",
      unlocked: true,
      date: "2024-09-30"
    },
    {
      id: "local_hero",
      title: "Local Hero",
      description: "Visited 5 different store locations",
      emoji: "🏪",
      unlocked: true,
      date: "2024-05-12"
    },
    {
      id: "points_collector",
      title: "Points Collector",
      description: "Earned 25,000 PC Points",
      emoji: "💎",
      unlocked: true,
      date: "2024-11-08"
    },
    {
      id: "century_club",
      title: "Century Club",
      description: "Complete 100 shopping trips",
      emoji: "💯",
      unlocked: false
    }
  ],
  topProducts: [
    { name: "Bananas", category: "Fresh Produce", purchases: 45, amount: 67.50 },
    { name: "Milk (2L)", category: "Dairy", purchases: 32, amount: 128.00 },
    { name: "Greek Yogurt", category: "Dairy", purchases: 28, amount: 168.00 },
    { name: "Chicken Breast", category: "Meat", purchases: 24, amount: 287.75 },
    { name: "Spinach", category: "Fresh Produce", purchases: 22, amount: 88.00 }
  ],
  stores: [
    { name: "Loblaws College & Bathurst", visits: 48, percentage: 38 },
    { name: "No Frills Queen St", visits: 32, percentage: 25 },
    { name: "Loblaws Maple Leaf Gardens", visits: 28, percentage: 22 },
    { name: "Metro Dundas West", visits: 19, percentage: 15 }
  ],
  savings: {
    totalSaved: 342.85,
    couponsUsed: 67,
    dealsClaimed: 23
  },
  
  // Gamification Data
  gamification: {
    currentChallenge: {
      name: "Organic Explorer Challenge",
      description: "Try 3 different organic products this week",
      progress: { current: 2, target: 3 },
      reward: "Double Points + Exclusive Recipe Access",
      daysLeft: 4,
      icon: "🌱"
    },
    nextChallenge: {
      name: "Italian Master Chef Week",
      description: "Buy fresh basil, quality tomatoes, and artisan cheese",
      reward: "Unlock Premium Recipe Collection + 500 bonus points",
      startsIn: 7,
      icon: "🍕"
    },
    streaks: {
      healthyShopping: { current: 12, best: 18, target: 20 },
      weeklyVisits: { current: 3, target: 4 }
    },
    upcomingRewards: [
      { name: "Double Points Weekend", type: "event", date: "This Saturday" },
      { name: "Early Access to Holiday Recipes", type: "exclusive", date: "Dec 15th" },
      { name: "Personal Nutrition Consultation", type: "premium", date: "New Year" }
    ],
    achievements: {
      recentlyUnlocked: [
        { name: "Consistent Shopper", icon: "🎯", unlockedDate: "2 days ago" },
        { name: "Fresh Produce Pro", icon: "🥗", unlockedDate: "1 week ago" }
      ],
      almostUnlocked: [
        { name: "Organic Enthusiast", icon: "🌱", progress: 80, requirement: "Buy 15 organic items" },
        { name: "Local Hero", icon: "🇨🇦", progress: 60, requirement: "Support 10 Canadian brands" }
      ]
    },
    weeklyWrapped: {
      nextAvailable: 7, // days
      weeklyTheme: "Holiday Prep Week",
      preview: "See how your holiday shopping compares to last year!"
    }
  }
};

// Personality insights based on shopping data
export const getShoppingPersonality = (data: ShoppingData) => {
  const { categories, shoppingPatterns } = data;
  const topCategory = categories[0];
  
  if (topCategory.name === "Fresh Produce" && topCategory.percentage > 30) {
    return {
      type: "Wow! You Love Cooking Italian",
      description: "You love to get fresh ingredients to make delectable pizzas that will make anyone say mama mia!",
      emoji: "🍕",
      tips: ["Try San Marzano tomatoes for authentic flavor", "Fresh basil makes all the difference", "Invest in good mozzarella di bufala"]
    };
  }
  
  if (shoppingPatterns.favoriteTime.includes("AM")) {
    return {
      type: "Early Bird Shopper",
      description: "You beat the crowds and get the freshest selection every time!",
      emoji: "🌅",
      tips: ["Take advantage of morning deals", "Try the bakery's fresh items", "Shop seasonal produce early"]
    };
  }
  
  return {
    type: "Balanced Shopper",
    description: "You maintain a great balance across all your shopping needs!",
    emoji: "⚖️",
    tips: ["Explore new categories", "Try bulk buying for staples", "Look for combo deals"]
  };
};

// Fun facts generator
export const generateFunFacts = (data: ShoppingData) => [
  `You saved enough money (${data.savings.totalSaved}) to buy ${Math.floor(data.savings.totalSaved / 4.99)} boxes of your favorite cereal! 📦`,
  `Your ${data.topProducts[0].purchases} banana purchases could make ${Math.floor(data.topProducts[0].purchases / 3)} delicious banana breads! 🍌`,
  `You visited stores ${data.user.totalTrips} times - that's like taking a world tour ${Math.floor(data.user.totalTrips / 50)} times! 🌍`,
  `Your PC Points (${data.user.pointsEarned.toLocaleString()}) could get you ${Math.floor(data.user.pointsEarned / 1000)} free items! 🎁`
]; 