'use client';

import React, { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { 
  Calendar, 
  ShoppingCart, 
  TrendingUp, 
  Award,
  Sparkles,
  ArrowRight 
} from 'lucide-react';
import { WrappedJourney } from '@/components/wrapped-journey';

export default function WrappedPage() {
  const [showJourney, setShowJourney] = useState(false);

  if (showJourney) {
    return <WrappedJourney onClose={() => setShowJourney(false)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-pink-50 dark:from-gray-950 dark:via-gray-900 dark:to-pink-950">
      <div className="container mx-auto px-6 py-12">
        {/* Header */}
        <div className="text-center mb-12">
          <Badge variant="secondary" className="mb-6 px-4 py-2">
            <Sparkles className="mr-2 h-4 w-4" />
            Your 2024 Shopping Journey
          </Badge>
          <h1 className="text-5xl font-bold bg-gradient-to-r from-purple-600 via-pink-600 to-orange-600 bg-clip-text text-transparent mb-4">
            Loblaws Wrapped
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Discover your shopping story, achievements, and impact from this year
          </p>
        </div>

        {/* Stats Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {/* Total Spent Card */}
          <Card className="hover:shadow-lg transition-shadow border-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <ShoppingCart className="h-8 w-8 text-purple-600" />
                <Badge variant="outline">2024</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-2xl font-bold">$2,847</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Total Spent</p>
                <div className="flex items-center text-green-600">
                  <TrendingUp className="h-4 w-4 mr-1" />
                  <span className="text-xs">12% savings vs. avg</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Shopping Trips Card */}
          <Card className="hover:shadow-lg transition-shadow border-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Calendar className="h-8 w-8 text-blue-600" />
                <Badge variant="outline">Trips</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-2xl font-bold">127</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Shopping Trips</p>
                <div className="flex items-center text-blue-600">
                  <Calendar className="h-4 w-4 mr-1" />
                  <span className="text-xs">~2.4 per week</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Points Earned Card */}
          <Card className="hover:shadow-lg transition-shadow border-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <Award className="h-8 w-8 text-orange-600" />
                <Badge variant="outline">PC Points</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-2xl font-bold">28,470</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Points Earned</p>
                <div className="flex items-center text-orange-600">
                  <Sparkles className="h-4 w-4 mr-1" />
                  <span className="text-xs">$28.47 value</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Favorite Category Card */}
          <Card className="hover:shadow-lg transition-shadow border-2">
            <CardHeader className="pb-2">
              <div className="flex items-center justify-between">
                <span className="text-2xl">🥬</span>
                <Badge variant="outline">Top Category</Badge>
              </div>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                <p className="text-2xl font-bold">Fresh Produce</p>
                <p className="text-sm text-gray-600 dark:text-gray-300">Your #1 Category</p>
                <div className="flex items-center text-green-600">
                  <span className="text-xs">34% of all purchases</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Current Challenge Preview */}
        <Card className="mb-8 border-2 border-green-200 dark:border-green-800 bg-gradient-to-r from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <span className="text-3xl">🌱</span>
                <div>
                  <h3 className="font-semibold text-green-700 dark:text-green-300">Organic Explorer Challenge</h3>
                  <p className="text-sm text-green-600 dark:text-green-400">Try 3 different organic products this week</p>
                </div>
              </div>
              <div className="text-right">
                <div className="flex items-center gap-2 mb-2">
                  <div className="bg-green-200 dark:bg-green-800 rounded-full h-2 w-24">
                    <div className="bg-green-500 h-full rounded-full w-[67%] transition-all duration-1000" />
                  </div>
                  <span className="text-sm font-medium text-green-700 dark:text-green-300">2/3</span>
                </div>
                <Badge variant="outline" className="border-green-500 text-green-700 dark:text-green-300">
                  4 days left
                </Badge>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Main Wrapped Story Card */}
        <Card className="mb-8 border-2 border-purple-200 dark:border-purple-800">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Sparkles className="h-6 w-6 text-purple-600" />
              Your Shopping Story Starts Here
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-8">
              <div className="animate-pulse space-y-4">
                <div className="h-32 w-32 mx-auto bg-gradient-to-r from-purple-100 to-pink-100 dark:from-purple-900 dark:to-pink-900 rounded-full flex items-center justify-center">
                  <Sparkles className="h-16 w-16 text-purple-400" />
                </div>
                <p className="text-lg text-gray-600 dark:text-gray-300">
                  Loading your personalized wrapped experience...
                </p>
              </div>
              <Button 
                className="mt-6" 
                size="lg"
                onClick={() => setShowJourney(true)}
              >
                <span>Start Your Journey</span>
                <ArrowRight className="ml-2 h-4 w-4" />
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Interactive Feature Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Shopping Patterns Card */}
          <Card className="hover:shadow-lg transition-all border-2 border-blue-200 dark:border-blue-800 bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-950 dark:to-indigo-950">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                📊 Shopping Patterns
                <Badge variant="outline" className="text-xs">Active</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Favorite Day</p>
                <div className="flex items-center gap-2">
                  <Calendar className="h-4 w-4 text-blue-600" />
                  <span className="font-semibold text-blue-700 dark:text-blue-300">Saturday</span>
                  <Badge variant="secondary" className="text-xs">38 trips</Badge>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Peak Time</p>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🕙</span>
                  <span className="font-semibold text-blue-700 dark:text-blue-300">10:30 AM</span>
                  <Badge variant="secondary" className="text-xs">Morning person!</Badge>
                </div>
              </div>
              <div className="grid grid-cols-3 gap-2 mt-4">
                <div className="text-center p-2 bg-blue-100 dark:bg-blue-900 rounded">
                  <div className="font-bold text-blue-700 dark:text-blue-300">$22</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Avg Trip</div>
                </div>
                <div className="text-center p-2 bg-indigo-100 dark:bg-indigo-900 rounded">
                  <div className="font-bold text-indigo-700 dark:text-indigo-300">2.4</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Per Week</div>
                </div>
                <div className="text-center p-2 bg-purple-100 dark:bg-purple-900 rounded">
                  <div className="font-bold text-purple-700 dark:text-purple-300">12</div>
                  <div className="text-xs text-gray-600 dark:text-gray-400">Best Streak</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Achievements Card */}
          <Card className="hover:shadow-lg transition-all border-2 border-yellow-200 dark:border-yellow-800 bg-gradient-to-br from-yellow-50 to-orange-50 dark:from-yellow-950 dark:to-orange-950">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                🏆 Achievements
                <Badge variant="outline" className="text-xs">5 Unlocked</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="grid grid-cols-2 gap-2">
                <div className="text-center p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                  <div className="text-2xl mb-1">🌅</div>
                  <div className="text-xs font-medium text-yellow-700 dark:text-yellow-300">Early Bird</div>
                </div>
                <div className="text-center p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                  <div className="text-2xl mb-1">🌱</div>
                  <div className="text-xs font-medium text-green-700 dark:text-green-300">Green Thumb</div>
                </div>
                <div className="text-center p-3 bg-red-100 dark:bg-red-900 rounded-lg">
                  <div className="text-2xl mb-1">🔥</div>
                  <div className="text-xs font-medium text-red-700 dark:text-red-300">Streak Master</div>
                </div>
                <div className="text-center p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <div className="text-2xl mb-1">🏪</div>
                  <div className="text-xs font-medium text-blue-700 dark:text-blue-300">Local Hero</div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-orange-100 dark:bg-orange-900 rounded-lg border-2 border-dashed border-orange-300 dark:border-orange-700">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-medium text-orange-700 dark:text-orange-300">Next: 💯 Century Club</span>
                  <Badge variant="outline" className="text-xs border-orange-400 text-orange-600 dark:text-orange-400">96%</Badge>
                </div>
                <div className="mt-2 bg-orange-200 dark:bg-orange-800 rounded-full h-2">
                  <div className="bg-orange-500 h-full rounded-full w-[96%]" />
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Impact Story Card */}
          <Card className="hover:shadow-lg transition-all border-2 border-green-200 dark:border-green-800 bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-950 dark:to-emerald-950">
            <CardHeader>
              <CardTitle className="text-lg flex items-center gap-2">
                🌱 Impact Story
                <Badge variant="outline" className="text-xs">2024</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Environmental Impact</p>
                <div className="flex items-center gap-2 mb-2">
                  <span className="text-lg">♻️</span>
                  <span className="font-semibold text-green-700 dark:text-green-300">34% Organic Choices</span>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-lg">🛍️</span>
                  <span className="text-sm text-green-600 dark:text-green-400">12 Reusable Bags Used</span>
                </div>
              </div>
              <div>
                <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">Community Support</p>
                <div className="grid grid-cols-2 gap-2">
                  <div className="text-center p-2 bg-green-100 dark:bg-green-900 rounded">
                    <div className="font-bold text-green-700 dark:text-green-300">🇨🇦 67</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Canadian Products</div>
                  </div>
                  <div className="text-center p-2 bg-emerald-100 dark:bg-emerald-900 rounded">
                    <div className="font-bold text-emerald-700 dark:text-emerald-300">💰 $342</div>
                    <div className="text-xs text-gray-600 dark:text-gray-400">Local Economy</div>
                  </div>
                </div>
              </div>
              <div className="mt-4 p-3 bg-green-100 dark:bg-green-900 rounded-lg">
                <div className="text-center">
                  <div className="text-lg font-bold text-green-700 dark:text-green-300">🌍 Carbon Footprint</div>
                  <div className="text-sm text-green-600 dark:text-green-400">15% Lower Than Average</div>
                  <Badge className="mt-1 bg-green-500/20 text-green-700 dark:text-green-300 border-green-400">Eco Warrior</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
} 