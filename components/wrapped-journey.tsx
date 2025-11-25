'use client';

import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  ChevronLeft,
  ChevronRight,
  ShoppingCart,
  Calendar,
  Award,
  TrendingUp,
  Heart,
  Sparkles,
  X,
  Target,
  Clock,
  Zap,
  Trophy,
} from 'lucide-react';
import { mockShoppingData, getShoppingPersonality } from '@/lib/mockData';

export const WrappedJourney: React.FC<{ onClose: () => void }> = ({
  onClose,
}) => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const totalSlides = 9;

  const nextSlide = () => {
    if (currentSlide < totalSlides - 1) {
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide(currentSlide - 1);
    }
  };

  // Force video refresh when slide changes
  React.useEffect(() => {
    const videos = document.querySelectorAll('video');
    videos.forEach((video) => {
      video.load(); // Reload the video element
    });
  }, [currentSlide]);

  const renderSlide = () => {
    switch (currentSlide) {
      case 0:
        return (
          <div className="relative h-screen bg-gradient-to-br from-purple-900 via-gray-900 to-pink-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-1000"
                style={{
                  width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>

            <div className="text-center z-10 max-w-2xl mx-auto px-6">
              <Badge className="mb-6 bg-purple-500/20 text-purple-200 border-purple-400">
                <Sparkles className="mr-2 h-4 w-4" />
                Your 2024 Journey Begins
              </Badge>

              <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-purple-300 via-pink-300 to-orange-300 bg-clip-text text-transparent animate-pulse">
                ${mockShoppingData.user.totalSpent.toLocaleString()}
              </h1>

              {/* Video Integration */}
              <div className="mb-6 rounded-xl overflow-hidden shadow-2xl max-w-sm mx-auto border-2 border-purple-400/30">
                <video
                  key={`checkout-video-${currentSlide}`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-40 object-cover"
                  style={{ aspectRatio: '16/9' }}
                >
                  <source
                    src="/videos/Video_Ready_Cash_Checkout.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>

              <p className="text-2xl text-white/90 mb-4">
                Total spent this year
              </p>

              <p className="text-lg text-white/70 mb-8">
                That&apos;s an average of $
                {(mockShoppingData.user.totalSpent / 12).toFixed(0)} per month
              </p>

              <div className="flex items-center justify-center gap-4 mb-8">
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                  <ShoppingCart className="h-5 w-5 text-purple-300" />
                  <span className="text-white">
                    {mockShoppingData.user.totalTrips} trips
                  </span>
                </div>
                <div className="flex items-center gap-2 bg-white/10 rounded-full px-4 py-2">
                  <Award className="h-5 w-5 text-orange-300" />
                  <span className="text-white">
                    {mockShoppingData.user.pointsEarned.toLocaleString()} points
                  </span>
                </div>
              </div>
            </div>

            <Button
              onClick={nextSlide}
              className="absolute bottom-8 right-8 bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              size="lg"
            >
              <span>Continue</span>
              <ChevronRight className="ml-2 h-5 w-5" />
            </Button>

            <div className="absolute top-10 left-10 w-32 h-32 bg-purple-500/20 rounded-full blur-xl animate-pulse" />
            <div className="absolute bottom-20 right-20 w-40 h-40 bg-pink-500/20 rounded-full blur-xl animate-pulse" />
          </div>
        );

      case 1:
        const maxAmount = Math.max(
          ...mockShoppingData.monthlySpending.map((m) => m.amount)
        );
        return (
          <div className="relative h-screen bg-gradient-to-br from-blue-900 via-gray-900 to-purple-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-purple-400 rounded-full transition-all duration-1000"
                style={{
                  width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>

            <div className="text-center z-10 max-w-4xl mx-auto px-6">
              <Badge className="mb-6 bg-blue-500/20 text-blue-200 border-blue-400">
                <TrendingUp className="mr-2 h-4 w-4" />
                Monthly Spending Pattern
              </Badge>

              <h2 className="text-4xl font-bold mb-8 text-white">
                Your Shopping Rhythm
              </h2>

              {/* Video Integration */}
              <div className="mb-8 rounded-xl overflow-hidden shadow-2xl max-w-sm mx-auto border-2 border-blue-400/30">
                <video
                  key={`grocery-video-${currentSlide}`}
                  autoPlay
                  loop
                  muted
                  playsInline
                  preload="auto"
                  className="w-full h-40 object-cover"
                  style={{ aspectRatio: '16/9' }}
                >
                  <source
                    src="/videos/Video_Generation_Confirmation_Grocery.mp4"
                    type="video/mp4"
                  />
                </video>
              </div>

              <div className="grid grid-cols-6 lg:grid-cols-12 gap-3 mb-8">
                {mockShoppingData.monthlySpending.map((month, index) => (
                  <div key={month.month} className="text-center">
                    <div
                      className="bg-gradient-to-t from-blue-500 to-purple-500 rounded-lg mb-2 mx-auto transition-all duration-1000 hover:scale-110"
                      style={{
                        height: `${(month.amount / maxAmount) * 120}px`,
                        width: '24px',
                      }}
                    />
                    <p className="text-xs text-white/70">{month.month}</p>
                    <p className="text-xs text-white font-semibold">
                      ${month.amount.toFixed(0)}
                    </p>
                  </div>
                ))}
              </div>

              <p className="text-lg text-white/80">
                Your biggest shopping month was{' '}
                <span className="text-blue-300 font-semibold">November</span>{' '}
                with{' '}
                <span className="text-blue-300 font-semibold">16 trips</span>
              </p>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between">
              <Button
                onClick={prevSlide}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button
                onClick={nextSlide}
                className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600"
              >
                <span>Next</span>
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="relative h-screen bg-gradient-to-br from-green-900 via-gray-900 to-blue-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-blue-400 rounded-full transition-all duration-1000"
                style={{
                  width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>

            <div className="text-center z-10 max-w-4xl mx-auto px-6">
              <Badge className="mb-6 bg-green-500/20 text-green-200 border-green-400">
                <Heart className="mr-2 h-4 w-4" />
                What You Love Most
              </Badge>

              <h2 className="text-4xl font-bold mb-8 text-white">
                Your Shopping Categories
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {mockShoppingData.categories.map((category, index) => (
                  <Card
                    key={category.name}
                    className="bg-white/10 border-white/20 backdrop-blur-sm hover:bg-white/20 transition-all duration-300"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-3">{category.emoji}</div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {category.name}
                      </h3>
                      <p className="text-2xl font-bold text-green-300 mb-1">
                        ${category.amount.toFixed(0)}
                      </p>
                      <p className="text-sm text-white/70">
                        {category.percentage}% of spending
                      </p>

                      <div className="mt-3 bg-white/20 rounded-full h-2">
                        <div
                          className="bg-gradient-to-r from-green-400 to-blue-400 h-full rounded-full transition-all duration-1000"
                          style={{ width: `${category.percentage}%` }}
                        />
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <p className="text-lg text-white/80">
                You&apos;re definitely a{' '}
                <span className="text-green-300 font-semibold">
                  health-conscious shopper!
                </span>{' '}
                🌱
              </p>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between">
              <Button
                onClick={prevSlide}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button
                onClick={nextSlide}
                className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600"
              >
                <span>Next</span>
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="relative h-screen bg-gradient-to-br from-orange-900 via-gray-900 to-red-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-orange-400 to-red-400 rounded-full transition-all duration-1000"
                style={{
                  width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>

            <div className="text-center z-10 max-w-4xl mx-auto px-6">
              <Badge className="mb-6 bg-orange-500/20 text-orange-200 border-orange-400">
                <Calendar className="mr-2 h-4 w-4" />
                Your Shopping Habits
              </Badge>

              <h2 className="text-4xl font-bold mb-12 text-white">
                When You Shop
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="text-6xl mb-4">📅</div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Favorite Day
                    </h3>
                    <p className="text-3xl font-bold text-orange-300">
                      {mockShoppingData.shoppingPatterns.favoriteDay}
                    </p>
                    <p className="text-sm text-white/70 mt-2">
                      You love weekend shopping!
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="text-6xl mb-4">🕰️</div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      Favorite Time
                    </h3>
                    <p className="text-3xl font-bold text-orange-300">
                      {mockShoppingData.shoppingPatterns.favoriteTime}
                    </p>
                    <p className="text-sm text-white/70 mt-2">
                      Morning person detected!
                    </p>
                  </CardContent>
                </Card>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">💰</div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Average Trip
                    </h3>
                    <p className="text-2xl font-bold text-red-300">
                      ${mockShoppingData.shoppingPatterns.averageTrip}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 border-white/20 backdrop-blur-sm">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-3">🔥</div>
                    <h3 className="text-lg font-semibold text-white mb-2">
                      Longest Streak
                    </h3>
                    <p className="text-2xl font-bold text-red-300">
                      {mockShoppingData.shoppingPatterns.longestStreak} weeks
                    </p>
                  </CardContent>
                </Card>
              </div>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between">
              <Button
                onClick={prevSlide}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button
                onClick={nextSlide}
                className="bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600"
              >
                <span>Next</span>
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        );

      case 4:
        const unlockedAchievements = mockShoppingData.achievements.filter(
          (a) => a.unlocked
        );
        return (
          <div className="relative h-screen bg-gradient-to-br from-yellow-900 via-gray-900 to-orange-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-400 rounded-full transition-all duration-1000"
                style={{
                  width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>

            <div className="text-center z-10 max-w-5xl mx-auto px-6">
              <Badge className="mb-6 bg-yellow-500/20 text-yellow-200 border-yellow-400">
                <Award className="mr-2 h-4 w-4" />
                Your Achievements
              </Badge>

              <h2 className="text-4xl font-bold mb-8 text-white">
                Unlocked This Year
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                {unlockedAchievements.map((achievement, index) => (
                  <Card
                    key={achievement.id}
                    className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-all duration-300"
                  >
                    <CardContent className="p-6 text-center">
                      <div className="text-5xl mb-4 animate-bounce">
                        {achievement.emoji}
                      </div>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {achievement.title}
                      </h3>
                      <p className="text-sm text-white/70 mb-3">
                        {achievement.description}
                      </p>
                      <Badge
                        variant="outline"
                        className="border-yellow-400 text-yellow-300"
                      >
                        {achievement.date}
                      </Badge>
                    </CardContent>
                  </Card>
                ))}
              </div>

              <p className="text-lg text-white/80">
                You&apos;ve unlocked{' '}
                <span className="text-yellow-300 font-semibold">
                  {unlockedAchievements.length} achievements
                </span>{' '}
                this year! 🏆
              </p>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between">
              <Button
                onClick={prevSlide}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button
                onClick={nextSlide}
                className="bg-gradient-to-r from-yellow-500 to-orange-500 hover:from-yellow-600 hover:to-orange-600"
              >
                <span>Personality Reveal</span>
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        );

      case 5:
        const personality = getShoppingPersonality(mockShoppingData);
        return (
          <div className="relative h-screen bg-gradient-to-br from-purple-900 via-pink-900 to-red-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-purple-400 to-pink-400 rounded-full transition-all duration-1000"
                style={{ width: `100%` }}
              />
            </div>

            <div className="text-center z-10 max-w-4xl mx-auto px-6">
              <Badge className="mb-8 bg-purple-500/20 text-purple-200 border-purple-400">
                <Sparkles className="mr-2 h-4 w-4" />
                Your Shopping Personality
              </Badge>

              <div className="mb-8">
                {/* Pizza Video Integration */}
                <div className="mb-8 rounded-xl overflow-hidden shadow-2xl max-w-sm mx-auto border-2 border-purple-400/30">
                  <video
                    key={`pizza-video-${currentSlide}`}
                    autoPlay
                    loop
                    muted
                    playsInline
                    preload="auto"
                    className="w-full h-40 object-cover"
                    style={{ aspectRatio: '16/9' }}
                  >
                    <source
                      src="/videos/Pizza_Video_Ready_Link_Provided.mp4"
                      type="video/mp4"
                    />
                  </video>
                </div>

                <h2 className="text-5xl font-bold mb-6 bg-gradient-to-r from-purple-300 via-pink-300 to-red-300 bg-clip-text text-transparent">
                  {personality.type}
                </h2>
                <p className="text-xl text-white/90 mb-8 max-w-2xl mx-auto">
                  {personality.description}
                </p>
              </div>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm max-w-2xl mx-auto">
                <CardContent className="p-8">
                  <h3 className="text-lg font-semibold text-white mb-4">
                    Personalized Tips:
                  </h3>
                  <ul className="space-y-3">
                    {personality.tips.map((tip, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-white/80"
                      >
                        <Sparkles className="h-4 w-4 text-purple-300 mt-1 flex-shrink-0" />
                        <span>{tip}</span>
                      </li>
                    ))}
                  </ul>
                </CardContent>
              </Card>

              <div className="mt-8">
                <Button
                  onClick={onClose}
                  size="lg"
                  className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 px-8"
                >
                  <span>Complete Your Journey</span>
                  <Sparkles className="ml-2 h-5 w-5" />
                </Button>
              </div>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between">
              <Button
                onClick={prevSlide}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button
                onClick={nextSlide}
                className="bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600"
              >
                <span>Health Insights</span>
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>

            <div className="absolute top-20 left-20 w-40 h-40 bg-purple-500/20 rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-20 right-20 w-32 h-32 bg-pink-500/20 rounded-full blur-xl animate-pulse" />
          </div>
        );

      case 6:
        return (
          <div className="relative h-screen bg-gradient-to-br from-green-900 via-gray-900 to-emerald-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-green-400 to-emerald-400 rounded-full transition-all duration-1000"
                style={{
                  width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>

            <div className="text-center z-10 max-w-4xl mx-auto px-6">
              <Badge className="mb-8 bg-green-500/20 text-green-200 border-green-400">
                <Heart className="mr-2 h-4 w-4" />
                Health Insights
              </Badge>

              <h2 className="text-4xl font-bold mb-8 text-white">
                Your Healthy Shopping Journey
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="text-6xl mb-4">🥗</div>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      Fresh & Healthy
                    </h3>
                    <p className="text-white/80 mb-4">
                      34% of your spending goes to fresh produce - that&apos;s
                      amazing!
                    </p>
                    <div className="bg-green-500/20 rounded-full h-3">
                      <div className="bg-green-400 h-full rounded-full w-[34%] transition-all duration-1000" />
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-transform duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="text-6xl mb-4">🍕</div>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      Italian Cooking Master
                    </h3>
                    <p className="text-white/80 mb-4">
                      You consistently buy fresh basil, tomatoes, and quality
                      cheese!
                    </p>
                    <div className="flex justify-center gap-2">
                      <span className="bg-green-400/20 px-3 py-1 rounded-full text-green-300 text-sm">
                        Fresh Herbs
                      </span>
                      <span className="bg-red-400/20 px-3 py-1 rounded-full text-red-300 text-sm">
                        Tomatoes
                      </span>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm max-w-2xl mx-auto">
                <CardContent className="p-8">
                  <h3 className="text-lg font-semibold text-white mb-6 text-center">
                    🎯 Health Score Breakdown
                  </h3>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center">
                      <span className="text-white">Fresh Produce</span>
                      <div className="flex items-center gap-3">
                        <div className="bg-white/20 rounded-full h-2 w-32">
                          <div className="bg-green-400 h-full rounded-full w-[90%]" />
                        </div>
                        <span className="text-green-300 font-bold">A+</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white">Processed Foods</span>
                      <div className="flex items-center gap-3">
                        <div className="bg-white/20 rounded-full h-2 w-32">
                          <div className="bg-yellow-400 h-full rounded-full w-[25%]" />
                        </div>
                        <span className="text-yellow-300 font-bold">B</span>
                      </div>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-white">Organic Choices</span>
                      <div className="flex items-center gap-3">
                        <div className="bg-white/20 rounded-full h-2 w-32">
                          <div className="bg-green-400 h-full rounded-full w-[70%]" />
                        </div>
                        <span className="text-green-300 font-bold">A</span>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between">
              <Button
                onClick={prevSlide}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button
                onClick={nextSlide}
                className="bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600"
              >
                <span>Get Suggestions</span>
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        );

      case 7:
        return (
          <div className="relative h-screen bg-gradient-to-br from-blue-900 via-gray-900 to-cyan-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full transition-all duration-1000"
                style={{
                  width: `${((currentSlide + 1) / totalSlides) * 100}%`,
                }}
              />
            </div>

            <div className="text-center z-10 max-w-5xl mx-auto px-6">
              <Badge className="mb-8 bg-blue-500/20 text-blue-200 border-blue-400">
                <Sparkles className="mr-2 h-4 w-4" />
                Personalized Suggestions
              </Badge>

              <h2 className="text-4xl font-bold mb-12 text-white">
                Level Up Your Italian Cooking Game
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">🍅</div>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      Upgrade Your Tomatoes
                    </h3>
                    <p className="text-white/80 text-sm mb-4">
                      Try San Marzano tomatoes for authentic Italian flavor!
                    </p>
                    <Badge
                      variant="outline"
                      className="border-blue-400 text-blue-300"
                    >
                      Premium Pick
                    </Badge>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">🧀</div>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      Cheese Adventure
                    </h3>
                    <p className="text-white/80 text-sm mb-4">
                      Mozzarella di Bufala will take your pizzas to the next
                      level!
                    </p>
                    <Badge
                      variant="outline"
                      className="border-blue-400 text-blue-300"
                    >
                      Artisan Choice
                    </Badge>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-all duration-300">
                  <CardContent className="p-6 text-center">
                    <div className="text-4xl mb-4">🌿</div>
                    <h3 className="text-lg font-semibold text-white mb-3">
                      Fresh Herb Garden
                    </h3>
                    <p className="text-white/80 text-sm mb-4">
                      Fresh basil and oregano make all the difference!
                    </p>
                    <Badge
                      variant="outline"
                      className="border-blue-400 text-blue-300"
                    >
                      Garden Fresh
                    </Badge>
                  </CardContent>
                </Card>
              </div>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm max-w-3xl mx-auto mb-8">
                <CardContent className="p-8">
                  <h3 className="text-xl font-semibold text-white mb-6 text-center">
                    🎯 Smart Shopping Tips
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          1
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            Shop the perimeter first
                          </p>
                          <p className="text-white/70 text-sm">
                            Fresh produce, dairy, and meat are usually around
                            the edges
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          2
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            Seasonal shopping
                          </p>
                          <p className="text-white/70 text-sm">
                            Buy tomatoes and basil in summer for peak flavor
                          </p>
                        </div>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          3
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            Bulk herb buying
                          </p>
                          <p className="text-white/70 text-sm">
                            Buy fresh herbs in bulk and freeze for later
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center text-white text-xs font-bold">
                          4
                        </div>
                        <div>
                          <p className="text-white font-medium">
                            Store brand quality
                          </p>
                          <p className="text-white/70 text-sm">
                            PC Organics often matches premium brands
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>

            <div className="absolute bottom-8 left-8 right-8 flex justify-between">
              <Button
                onClick={prevSlide}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
              <Button
                onClick={nextSlide}
                className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600"
              >
                <span>Start Your Journey</span>
                <ChevronRight className="ml-2 h-5 w-5" />
              </Button>
            </div>
          </div>
        );

      case 8:
        return (
          <div className="relative h-screen bg-gradient-to-br from-emerald-900 via-gray-900 to-teal-900 flex items-center justify-center overflow-hidden">
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="absolute top-6 right-6 text-white hover:bg-white/20 z-50"
            >
              <X className="h-5 w-5" />
            </Button>

            <div className="absolute top-6 left-6 right-20 h-1 bg-white/20 rounded-full">
              <div
                className="h-full bg-gradient-to-r from-emerald-400 to-teal-400 rounded-full transition-all duration-1000"
                style={{ width: `100%` }}
              />
            </div>

            <div className="text-center z-10 max-w-4xl mx-auto px-6">
              <div className="mb-8">
                <div className="text-8xl mb-6 animate-bounce">🚀</div>
                <h1 className="text-6xl font-bold mb-6 bg-gradient-to-r from-emerald-300 via-teal-300 to-cyan-300 bg-clip-text text-transparent">
                  Start Your Healthier Journey
                </h1>
                <p className="text-2xl text-white/90 mb-8 max-w-3xl mx-auto">
                  You&apos;re already crushing it with 34% fresh produce!
                  Let&apos;s take your Italian cooking to the next level.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-12">
                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="text-5xl mb-4">🎯</div>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      Your Next Goal
                    </h3>
                    <p className="text-white/80 mb-4">
                      Increase organic choices to 80% for an even healthier
                      lifestyle!
                    </p>
                    <div className="bg-emerald-500/20 rounded-full h-3 mb-2">
                      <div className="bg-emerald-400 h-full rounded-full w-[70%] transition-all duration-2000" />
                    </div>
                    <p className="text-emerald-300 text-sm">
                      Currently at 70% - you&apos;re so close!
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-white/10 border-white/20 backdrop-blur-sm hover:scale-105 transition-all duration-300">
                  <CardContent className="p-8 text-center">
                    <div className="text-5xl mb-4">💰</div>
                    <h3 className="text-xl font-semibold text-white mb-4">
                      Savings Unlocked
                    </h3>
                    <p className="text-white/80 mb-4">
                      Your healthy choices saved you $342 this year in potential
                      health costs!
                    </p>
                    <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-400">
                      Health Investment: $342
                    </Badge>
                  </CardContent>
                </Card>
              </div>

              <div className="space-y-6">
                <Button
                  size="lg"
                  className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 px-12 py-4 text-xl"
                  onClick={() => window.open('/shop', '_blank')}
                >
                  <ShoppingCart className="mr-3 h-6 w-6" />
                  <span>Continue Shopping Smart</span>
                  <Sparkles className="ml-3 h-6 w-6" />
                </Button>

                <div className="flex flex-col sm:flex-row gap-4 justify-center">
                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                    onClick={() =>
                      navigator.share &&
                      navigator.share({
                        title: 'My Loblaws Wrapped 2024',
                        text: 'Check out my shopping journey - I&apos;m a healthy Italian cooking enthusiast! 🍕',
                        url: window.location.href,
                      })
                    }
                  >
                    <Heart className="mr-2 h-4 w-4" />
                    Share Your Journey
                  </Button>

                  <Button
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10"
                    onClick={onClose}
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    View Full Dashboard
                  </Button>
                </div>
              </div>

              {/* GAMIFICATION SECTION - THE HOOK! */}
              <div className="bg-white/10 border-white/20 backdrop-blur-sm rounded-xl p-8 max-w-4xl mx-auto mt-8">
                <div className="text-center mb-8">
                  <Badge className="mb-4 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 text-emerald-300 border-emerald-400">
                    <Zap className="mr-2 h-4 w-4" />
                    Keep The Momentum Going!
                  </Badge>
                  <h3 className="text-2xl font-bold text-white mb-4">
                    Your Next Adventure Awaits
                  </h3>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  {/* Next Challenge */}
                  <Card className="bg-gradient-to-br from-orange-900/30 to-red-900/30 border-orange-400/30">
                    <CardContent className="p-6 text-center">
                      <div className="text-4xl mb-4">🍕</div>
                      <h4 className="text-lg font-semibold text-white mb-2">
                        Italian Master Chef Week
                      </h4>
                      <p className="text-white/80 text-sm mb-4">
                        Buy fresh basil, quality tomatoes, and artisan cheese
                      </p>
                      <div className="flex items-center justify-center gap-2 mb-3">
                        <Clock className="h-4 w-4 text-orange-300" />
                        <span className="text-orange-300 font-medium">
                          Starts in 7 days
                        </span>
                      </div>
                      <Badge className="bg-orange-500/20 text-orange-300 border-orange-400">
                        500+ Bonus Points + Recipes
                      </Badge>
                    </CardContent>
                  </Card>

                  {/* Progress Tracking */}
                  <Card className="bg-gradient-to-br from-blue-900/30 to-purple-900/30 border-blue-400/30">
                    <CardContent className="p-6">
                      <div className="text-center mb-4">
                        <Trophy className="h-8 w-8 text-blue-300 mx-auto mb-2" />
                        <h4 className="text-lg font-semibold text-white">
                          Almost There!
                        </h4>
                      </div>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-white">
                              Organic Enthusiast
                            </span>
                            <span className="text-blue-300">80%</span>
                          </div>
                          <div className="bg-white/20 rounded-full h-2">
                            <div className="bg-blue-400 h-full rounded-full w-[80%]" />
                          </div>
                          <p className="text-xs text-white/60 mt-1">
                            3 more organic items to unlock!
                          </p>
                        </div>
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span className="text-white">Local Hero</span>
                            <span className="text-purple-300">60%</span>
                          </div>
                          <div className="bg-white/20 rounded-full h-2">
                            <div className="bg-purple-400 h-full rounded-full w-[60%]" />
                          </div>
                          <p className="text-xs text-white/60 mt-1">
                            4 more Canadian brands to go!
                          </p>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </div>

                {/* Weekly Wrapped Countdown */}
                <Card className="bg-gradient-to-r from-emerald-900/30 to-teal-900/30 border-emerald-400/30 mb-6">
                  <CardContent className="p-6 text-center">
                    <Target className="h-8 w-8 text-emerald-300 mx-auto mb-3" />
                    <h4 className="text-xl font-semibold text-white mb-2">
                      Holiday Prep Week
                    </h4>
                    <p className="text-white/80 mb-4">
                      See how your holiday shopping compares to last year!
                    </p>
                    <div className="flex items-center justify-center gap-6 mb-4">
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-300">
                          7
                        </div>
                        <div className="text-xs text-white/60">DAYS</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-300">
                          12
                        </div>
                        <div className="text-xs text-white/60">HOURS</div>
                      </div>
                      <div className="text-center">
                        <div className="text-2xl font-bold text-emerald-300">
                          34
                        </div>
                        <div className="text-xs text-white/60">MINS</div>
                      </div>
                    </div>
                    <Badge className="bg-emerald-500/20 text-emerald-300 border-emerald-400">
                      🎁 Next Weekly Wrapped Available
                    </Badge>
                  </CardContent>
                </Card>

                {/* Upcoming Rewards Teaser */}
                <div className="text-center">
                  <h5 className="text-lg font-semibold text-white mb-4">
                    🎯 Coming This Month
                  </h5>
                  <div className="flex flex-wrap justify-center gap-3">
                    <Badge
                      variant="outline"
                      className="border-yellow-400 text-yellow-300"
                    >
                      Double Points Weekend
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-pink-400 text-pink-300"
                    >
                      Holiday Recipe Access
                    </Badge>
                    <Badge
                      variant="outline"
                      className="border-blue-400 text-blue-300"
                    >
                      Nutrition Consultation
                    </Badge>
                  </div>
                </div>
              </div>

              <Card className="bg-white/10 border-white/20 backdrop-blur-sm max-w-2xl mx-auto mt-6">
                <CardContent className="p-6">
                  <p className="text-white/80 text-center italic">
                    &quot;Thanks for being part of the Loblaws family! Your
                    healthy choices inspire us to keep bringing you the freshest
                    ingredients for your culinary adventures. 🍅👨‍🍳&quot;
                  </p>
                  <p className="text-white/60 text-center text-sm mt-2">
                    - The Loblaws Team
                  </p>
                </CardContent>
              </Card>
            </div>

            <div className="absolute bottom-8 left-8">
              <Button
                onClick={prevSlide}
                variant="outline"
                className="border-white/20 text-white hover:bg-white/10"
              >
                <ChevronLeft className="mr-2 h-5 w-5" />
                Back
              </Button>
            </div>

            <div className="absolute top-20 left-20 w-40 h-40 bg-emerald-500/20 rounded-full blur-2xl animate-pulse" />
            <div className="absolute bottom-20 right-20 w-32 h-32 bg-teal-500/20 rounded-full blur-xl animate-pulse" />
            <div className="absolute top-1/2 right-10 w-24 h-24 bg-cyan-500/20 rounded-full blur-lg animate-pulse" />
          </div>
        );

      default:
        return null;
    }
  };

  return <div className="fixed inset-0 z-50">{renderSlide()}</div>;
};
