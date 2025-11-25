import Leaderboard from '../../components/leaderboard';

export default function LeaderboardsPage() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen py-8">
      <h1 className="text-4xl font-bold mb-6">Weekly Leaderboards</h1>
      <Leaderboard />
    </main>
  );
} 