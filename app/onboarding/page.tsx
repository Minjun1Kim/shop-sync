"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabaseClient } from "@/lib/supabase/client";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export default function OnboardingPage() {
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const router = useRouter();
  const [userId, setUserId] = useState<string | null>(null);
  const [authChecked, setAuthChecked] = useState(false);
  const [zipcode, setZipcode] = useState("");

  useEffect(() => {
    async function getUser() {
      const { data } = await supabaseClient.auth.getSession();
      if (!data.session?.user?.id) {
        router.replace("/auth");
        return;
      }
      setUserId(data.session.user.id);
      // Check if user already exists in users table
      const { data: userRow } = await supabaseClient
        .from("users")
        .select("id, name")
        .eq("id", data.session.user.id)
        .maybeSingle();
      if (userRow && userRow.name) {
        // User is already onboarded, go to leaderboards
        router.replace("/leaderboards");
        return;
      }
      setAuthChecked(true);
    }
    getUser();
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    if (!username) {
      setError("Username is required");
      setLoading(false);
      return;
    }
    // Check for unique username (after login)
    const { data: existing } = await supabaseClient
      .from("users")
      .select("id")
      .eq("name", username)
      .maybeSingle();
    if (existing && existing.id) {
      setError("Username is already taken. Please choose another.");
      setLoading(false);
      return;
    }
    try {
      // Check if user row exists
      const { data: userRow } = await supabaseClient
        .from("users")
        .select("id")
        .eq("id", userId)
        .maybeSingle();
      let errorResult;
      if (userRow && userRow.id) {
        // Update existing row
        const { error } = await supabaseClient
          .from("users")
          .update({ name: username })
          .eq("id", userId);
        errorResult = error;
      } else {
        // Insert new row
        const { error } = await supabaseClient
          .from("users")
          .insert({ id: userId, name: username, points: 300, region: "Toronto" });
        errorResult = error;
      }
      if (errorResult) {
        setError("Failed to save. Try again.");
        setLoading(false);
        return;
      }
      router.replace("/leaderboards");
    } catch (err) {
      setError("Failed to save. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (!authChecked) {
    return null;
  }

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-700 via-blue-800 to-black text-white">
      <form onSubmit={handleSubmit} className="bg-black/80 p-8 rounded-3xl shadow-2xl w-full max-w-md flex flex-col gap-6 border border-purple-500">
        <h1 className="text-3xl font-extrabold text-center mb-2 bg-gradient-to-r from-purple-400 via-pink-400 to-yellow-300 bg-clip-text text-transparent">Welcome to ShopSync!</h1>
        <p className="text-center text-gray-200 mb-4">Let&apos;s get you set up.</p>
        <div>
          <label className="block mb-1 font-medium text-purple-200">Username</label>
          <Input value={username} onChange={e => setUsername(e.target.value)} placeholder="Enter your username" required className="bg-white/10 text-white border-purple-400 focus:border-yellow-400" />
        </div>
        <div>
          <label className="block mb-1 font-medium text-purple-200">Zipcode</label>
          <Input value={zipcode} onChange={e => setZipcode(e.target.value)} placeholder="Zipcode" className="bg-white/10 text-white border-purple-400 focus:border-yellow-400" />
        </div>
        {error && <div className="text-red-400 text-sm text-center">{error}</div>}
        <Button type="submit" className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white font-bold shadow-lg hover:scale-105 transition" disabled={loading}>{loading ? "Saving..." : "Continue"}</Button>
      </form>
    </main>
  );
} 