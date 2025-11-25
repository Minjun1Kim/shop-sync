import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import {
  ShoppingCart,
  Users,
  Trophy,
  Zap,
  MessageCircle,
  Target,
  Gift,
  Crown,
  Star,
  ArrowRight,
  Bot,
  Heart,
} from 'lucide-react';
import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-950 dark:via-gray-900 dark:to-purple-950">
      {/* Hero Section */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-20">
        <div className="text-center max-w-4xl mx-auto">
          <Badge
            variant="secondary"
            className="mb-4 sm:mb-6 px-3 sm:px-4 py-1 sm:py-2 text-xs sm:text-sm"
          >
            🏆 Loblaws Hackathon 2025
          </Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-4 sm:mb-6">
            ShopSync
          </h1>
          <p className="text-lg sm:text-xl lg:text-2xl text-gray-600 dark:text-gray-300 mb-3 sm:mb-4 font-medium">
            Shop Together, Save Together
          </p>
          <p className="text-base sm:text-lg text-gray-500 dark:text-gray-400 mb-6 sm:mb-8 max-w-2xl mx-auto leading-relaxed px-4 sm:px-0">
            Transform your shopping experience with AI-powered recommendations,
            social rewards, and community challenges. Make every purchase count
            towards collective savings and rewards.
          </p>
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center px-4 sm:px-0">
            <Button
              size="lg"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 text-base sm:text-lg"
              asChild
            >
              <Link href="/shop">
                <MessageCircle className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
                Start Shopping with AI
                <ArrowRight className="ml-2 h-4 w-4" />
              </Link>
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="w-full sm:w-auto px-6 sm:px-8 py-3 text-base sm:text-lg"
            >
              <Users className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
              Join a Group
            </Button>
          </div>
        </div>
      </section>

      {/* Problem & Solution */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="grid lg:grid-cols-2 gap-8 sm:gap-12 items-center">
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              The Challenge
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
              Shopping feels isolated. Loyalty programs lack engagement. People
              struggle to find the best deals while maintaining healthy spending
              habits.
            </p>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                <span className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  Individual shopping experiences
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                <span className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  Disconnected loyalty programs
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-red-500 rounded-full flex-shrink-0"></div>
                <span className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  No collaborative savings
                </span>
              </div>
            </div>
          </div>
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold mb-4 sm:mb-6">
              Our Solution
            </h2>
            <p className="text-gray-600 dark:text-gray-300 mb-4 sm:mb-6 text-base sm:text-lg leading-relaxed">
              ShopSync combines AI-powered shopping assistance with social
              rewards and group challenges to create an engaging, collaborative
              shopping experience.
            </p>
            <div className="space-y-2 sm:space-y-3">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                <span className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  AI chat for smart recommendations
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                <span className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  Social shopping groups
                </span>
              </div>
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-green-500 rounded-full flex-shrink-0"></div>
                <span className="text-gray-600 dark:text-gray-300 text-sm sm:text-base">
                  Collaborative rewards & leaderboards
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Features */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="text-center mb-12 sm:mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-3 sm:mb-4">
            How ShopSync Works
          </h2>
          <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
            Three pillars of social shopping that encourage healthy spending and
            collective rewards
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {/* Social */}
          <Card className="relative overflow-hidden border-2 hover:shadow-lg transition-shadow">
            <div className="absolute top-0 right-0 w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br from-blue-100 to-blue-200 dark:from-blue-900 dark:to-blue-800 rounded-bl-full"></div>
            <CardHeader>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 sm:p-3 bg-blue-100 dark:bg-blue-900 rounded-lg">
                  <Users className="h-5 sm:h-6 w-5 sm:w-6 text-blue-600 dark:text-blue-400" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  01 Social
                </Badge>
              </div>
              <CardTitle className="text-lg sm:text-xl">
                AI Shopping Assistant
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Chat with our AI to get personalized product recommendations and
                seamless purchasing
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-50 dark:bg-gray-800 p-3 sm:p-4 rounded-lg mb-3 sm:mb-4">
                <p className="text-xs sm:text-sm font-mono text-gray-700 dark:text-gray-300">
                  💬 &ldquo;I want to make a pizza&rdquo;
                </p>
                <p className="text-xs text-gray-500 mt-2">
                  AI shows: Dough, cheese, sauce, toppings with prices & rewards
                </p>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <Bot className="h-3 sm:h-4 w-3 sm:w-4 text-blue-500 flex-shrink-0" />
                  Smart product suggestions
                </li>
                <li className="flex items-center gap-2">
                  <ShoppingCart className="h-3 sm:h-4 w-3 sm:w-4 text-blue-500 flex-shrink-0" />
                  One-click add to cart
                </li>
                <li className="flex items-center gap-2">
                  <Zap className="h-3 sm:h-4 w-3 sm:w-4 text-blue-500 flex-shrink-0" />
                  Instant order creation
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Loyalty */}
          <Card className="relative overflow-hidden border-2 hover:shadow-lg transition-shadow">
            <div className="absolute top-0 right-0 w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br from-purple-100 to-purple-200 dark:from-purple-900 dark:to-purple-800 rounded-bl-full"></div>
            <CardHeader>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 sm:p-3 bg-purple-100 dark:bg-purple-900 rounded-lg">
                  <Heart className="h-5 sm:h-6 w-5 sm:w-6 text-purple-600 dark:text-purple-400" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  02 Loyalty
                </Badge>
              </div>
              <CardTitle className="text-lg sm:text-xl">
                Group Shopping
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Form groups of 5 friends and shop together for enhanced rewards
                and social fun
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex -space-x-1 sm:-space-x-2 mb-3 sm:mb-4 justify-center">
                {[1, 2, 3, 4, 5].map((i) => (
                  <div
                    key={i}
                    className="w-6 sm:w-8 h-6 sm:h-8 bg-gradient-to-r from-purple-400 to-pink-400 rounded-full border-2 border-white dark:border-gray-800 flex items-center justify-center text-white text-xs font-bold"
                  >
                    {i}
                  </div>
                ))}
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <Users className="h-3 sm:h-4 w-3 sm:w-4 text-purple-500 flex-shrink-0" />
                  Invite up to 5 friends
                </li>
                <li className="flex items-center gap-2">
                  <Target className="h-3 sm:h-4 w-3 sm:w-4 text-purple-500 flex-shrink-0" />
                  Shared shopping goals
                </li>
                <li className="flex items-center gap-2">
                  <Gift className="h-3 sm:h-4 w-3 sm:w-4 text-purple-500 flex-shrink-0" />
                  Group-based rewards
                </li>
              </ul>
            </CardContent>
          </Card>

          {/* Rewards */}
          <Card className="relative overflow-hidden border-2 hover:shadow-lg transition-shadow sm:col-span-2 lg:col-span-1">
            <div className="absolute top-0 right-0 w-16 sm:w-20 h-16 sm:h-20 bg-gradient-to-br from-yellow-100 to-yellow-200 dark:from-yellow-900 dark:to-yellow-800 rounded-bl-full"></div>
            <CardHeader>
              <div className="flex items-center gap-3 mb-3">
                <div className="p-2 sm:p-3 bg-yellow-100 dark:bg-yellow-900 rounded-lg">
                  <Trophy className="h-5 sm:h-6 w-5 sm:w-6 text-yellow-600 dark:text-yellow-400" />
                </div>
                <Badge variant="secondary" className="text-xs">
                  03 Rewards
                </Badge>
              </div>
              <CardTitle className="text-lg sm:text-xl">
                Weekly Leaderboards
              </CardTitle>
              <CardDescription className="text-sm sm:text-base">
                Compete individually and as a group. Top performers win points
                distributed equally among group members
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-2 sm:space-y-3 mb-3 sm:mb-4">
                <div className="flex items-center justify-between p-2 bg-gradient-to-r from-yellow-50 to-orange-50 dark:from-yellow-900/20 dark:to-orange-900/20 rounded">
                  <span className="flex items-center gap-2 text-xs sm:text-sm font-medium">
                    <Crown className="h-3 sm:h-4 w-3 sm:w-4 text-yellow-500 flex-shrink-0" />
                    #1 Team Alpha
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-yellow-600">
                    2,450 pts
                  </span>
                </div>
                <div className="flex items-center justify-between p-2 bg-gray-50 dark:bg-gray-800 rounded">
                  <span className="flex items-center gap-2 text-xs sm:text-sm">
                    <Star className="h-3 sm:h-4 w-3 sm:w-4 text-gray-400 flex-shrink-0" />
                    #2 Team Beta
                  </span>
                  <span className="text-xs sm:text-sm font-bold text-gray-600">
                    2,100 pts
                  </span>
                </div>
              </div>
              <ul className="space-y-2 text-xs sm:text-sm text-gray-600 dark:text-gray-300">
                <li className="flex items-center gap-2">
                  <Trophy className="h-3 sm:h-4 w-3 sm:w-4 text-yellow-500 flex-shrink-0" />
                  Individual & group rankings
                </li>
                <li className="flex items-center gap-2">
                  <Gift className="h-3 sm:h-4 w-3 sm:w-4 text-yellow-500 flex-shrink-0" />
                  Weekly prize distribution
                </li>
                <li className="flex items-center gap-2">
                  <Star className="h-3 sm:h-4 w-3 sm:w-4 text-yellow-500 flex-shrink-0" />
                  Points for healthy spending
                </li>
              </ul>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* Demo Section */}
      <section className="container mx-auto px-4 sm:px-6 py-12 sm:py-16">
        <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl sm:rounded-2xl p-6 sm:p-8 lg:p-12 text-white">
          <div className="max-w-3xl mx-auto text-center">
            <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold mb-4 sm:mb-6">
              Experience ShopSync in Action
            </h2>
            <p className="text-lg sm:text-xl text-blue-100 mb-6 sm:mb-8">
              See how AI transforms your shopping from individual purchases to
              social experiences with rewards
            </p>
            <div className="bg-white/10 backdrop-blur-sm rounded-lg p-4 sm:p-6 mb-6 sm:mb-8">
              <div className="text-left space-y-3">
                <div className="flex items-start gap-3">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 bg-white/20 rounded-full flex items-center justify-center text-xs sm:text-sm font-bold flex-shrink-0">
                    U
                  </div>
                  <div className="bg-white/10 rounded-lg px-3 sm:px-4 py-2 flex-1 text-sm sm:text-base">
                    &ldquo;I want to make a pizza tonight&rdquo;
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-6 sm:w-8 h-6 sm:h-8 bg-blue-500 rounded-full flex items-center justify-center flex-shrink-0">
                    <Bot className="h-3 sm:h-4 w-3 sm:w-4" />
                  </div>
                  <div className="bg-blue-500/20 rounded-lg px-3 sm:px-4 py-2 flex-1">
                    <p className="mb-2 text-sm sm:text-base">
                      Perfect! I found these items for your pizza:
                    </p>
                    <div className="text-xs sm:text-sm space-y-1">
                      <div>🍞 Pizza Dough - $2.99 (+5 pts)</div>
                      <div>🧀 Mozzarella Cheese - $4.49 (+8 pts)</div>
                      <div>🍅 Pizza Sauce - $1.99 (+3 pts)</div>
                      <div>🥓 Pepperoni - $3.99 (+6 pts)</div>
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      className="mt-3 text-xs sm:text-sm"
                    >
                      Add All to Cart
                    </Button>
                  </div>
                </div>
              </div>
            </div>
            <Button
              variant="secondary"
              size="lg"
              className="text-blue-600 w-full sm:w-auto"
            >
              <MessageCircle className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
              Try the Demo
            </Button>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 sm:px-6 py-16 sm:py-20 text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4 sm:mb-6">
          Ready to Transform Your Shopping?
        </h2>
        <p className="text-lg sm:text-xl text-gray-600 dark:text-gray-300 mb-6 sm:mb-8 max-w-2xl mx-auto">
          Join ShopSync today and start earning rewards with friends while
          building healthy spending habits
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center px-4 sm:px-0">
          <Button
            size="lg"
            className="w-full sm:w-auto px-6 sm:px-8 py-3 text-base sm:text-lg"
          >
            <Users className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
            Create Your Group
          </Button>
          <Button
            variant="outline"
            size="lg"
            className="w-full sm:w-auto px-6 sm:px-8 py-3 text-base sm:text-lg"
          >
            <Trophy className="mr-2 h-4 sm:h-5 w-4 sm:w-5" />
            View Leaderboards
          </Button>
        </div>
      </section>
    </div>
  );
}
