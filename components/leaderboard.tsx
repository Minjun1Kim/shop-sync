"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { Card } from "./ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "./ui/tabs";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "../components/ui/dialog";
import { supabaseClient } from "../lib/supabase/client";
import { cn } from "../lib/utils";
import { MapPin } from "lucide-react";

// Types
interface User {
  id: string;
  name: string;
  points: number;
  region: string;
}
interface Group {
  id: string;
  name: string;
  region: string;
  members: User[];
  points: number; // sum of member points
}
interface Prize {
  id: string;
  title: string;
  description: string;
  image_url: string;
  type: string;
}

type TabType = "individual" | "group";

export default function Leaderboard() {
  const [tab, setTab] = useState<TabType>("individual");
  const [users, setUsers] = useState<User[]>([]);
  const [groups, setGroups] = useState<Group[]>([]);
  const [prizes, setPrizes] = useState<Prize[]>([]);
  const [loading, setLoading] = useState(true);
  // Dialog state
  const [showCreate, setShowCreate] = useState(false);
  const [showJoin, setShowJoin] = useState(false);
  const [newGroupName, setNewGroupName] = useState("");
  const [joinCode, setJoinCode] = useState("");
  const region = "Toronto";

  // Auth state
  const [session, setSession] = useState<any>(null);
  const [userId, setUserId] = useState<string | null>(null);
  const [userGroupId, setUserGroupId] = useState<string | null>(null);
  const [userGroupName, setUserGroupName] = useState<string | null>(null);

  const router = useRouter();

  // Fetch session and user info
  useEffect(() => {
    const getSession = async () => {
      const { data } = await supabaseClient.auth.getSession();
      setSession(data.session);
      setUserId(data.session?.user?.id || null);
    };
    getSession();
    const { data: listener } = supabaseClient.auth.onAuthStateChange((_event, session) => {
      setSession(session);
      setUserId(session?.user?.id || null);
    });
    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  const fetchData = async () => {
    setLoading(true);
    // Fetch users in Toronto
    const { data: userData } = await supabaseClient
      .from("users")
      .select("id, name, points, region")
      .eq("region", region)
      .order("points", { ascending: false });
    setUsers(userData || []);
    // Fetch groups in Toronto
    const { data: groupData } = await supabaseClient
      .from("groups")
      .select("id, name, region")
      .eq("region", region);
    // For each group, fetch members and sum points
    const groupList: Group[] = [];
    if (groupData) {
      for (const g of groupData) {
        const { data: members } = await supabaseClient
          .from("group_members")
          .select("user_id, users(name, points, region)")
          .eq("group_id", g.id);
        const memberUsers: User[] = (members || []).map((m: any) => ({
          id: m.user_id,
          name: m.users.name,
          points: m.users.points,
          region: m.users.region,
        }));
        groupList.push({
          id: g.id,
          name: g.name,
          region: g.region,
          members: memberUsers,
          points: memberUsers.reduce((sum, u) => sum + u.points, 0),
        });
      }
    }
    // Sort groups by points
    groupList.sort((a, b) => b.points - a.points);
    setGroups(groupList);
    // Fetch prizes (this week only)
    const today = new Date().toISOString().slice(0, 10);
    const { data: prizeData } = await supabaseClient
      .from("prizes")
      .select("id, title, description, image_url, week_start, week_end, type")
      .lte("week_start", today)
      .gte("week_end", today);
    setPrizes(prizeData || []);
    // Fetch user's group membership
    if (userId) {
      const { data: membership } = await supabaseClient
        .from("group_members")
        .select("group_id, groups(name)")
        .eq("user_id", userId)
        .single();
      if (membership) {
        setUserGroupId(membership.group_id);
        setUserGroupName(membership.groups?.[0]?.name || null);
      } else {
        setUserGroupId(null);
        setUserGroupName(null);
      }
    }
    setLoading(false);
  };

  useEffect(() => {
    if (session) fetchData();
  }, [session, userId]);

  // Create group handler
  async function handleCreateGroup() {
    if (!newGroupName || !userId || userGroupId) return;
    const { data: groupData, error: groupError } = await supabaseClient
      .from("groups")
      .insert([{ name: newGroupName, region }])
      .select()
      .single();
    if (groupError || !groupData) return;
    await supabaseClient
      .from("group_members")
      .insert([{ group_id: groupData.id, user_id: userId }]);
    setShowCreate(false);
    setNewGroupName("");
    await fetchData();
  }

  // Join group handler
  async function handleJoinGroup() {
    if (!joinCode || !userId || userGroupId) return;
    await supabaseClient
      .from("group_members")
      .insert([{ group_id: joinCode, user_id: userId }]);
    setShowJoin(false);
    setJoinCode("");
    await fetchData();
  }

  // Login handler
  async function handleLogin() {
    await supabaseClient.auth.signInWithOAuth({ provider: "google" });
    router.push("/profile");
  }

  // Leave group handler
  async function handleLeaveGroup() {
    if (!userId || !userGroupId) return;
    await supabaseClient.from("group_members").delete().eq("user_id", userId).eq("group_id", userGroupId);
    setUserGroupId(null);
    setUserGroupName(null);
    await fetchData();
  }

  // Join group directly from card
  async function handleJoinGroupDirect(groupId: string) {
    if (!userId || userGroupId) return;
    await supabaseClient
      .from("group_members")
      .insert([{ group_id: groupId, user_id: userId }]);
    await fetchData();
  }

  if (!session) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh]">
        <h2 className="text-2xl font-bold mb-4">Sign in to view the leaderboard</h2>
        <Button onClick={handleLogin}>Sign in with Google</Button>
      </div>
    );
  }

  // Prizes: filter by type
  const filteredPrizes = prizes.filter(p => p.type === tab);

  return (
    <div className="flex gap-8 w-full max-w-6xl">
      {/* Main Leaderboard */}
      <div className="flex-1">
        <div className="flex items-center gap-2 mb-4">
          <MapPin className="w-5 h-5 text-primary" />
          <span className="font-semibold">Your region:</span>
          <span className="font-bold">Toronto</span>
        </div>
        {userGroupId && userGroupName && (
          <div className="mb-4 p-2 bg-green-100 text-green-800 rounded text-sm">
            You are in group: <span className="font-semibold">{userGroupName}</span>
          </div>
        )}
        <Tabs value={tab} onValueChange={v => setTab(v as TabType)} className="w-full">
          <TabsList className="mb-4">
            <TabsTrigger value="individual">Individual</TabsTrigger>
            <TabsTrigger value="group">Group</TabsTrigger>
          </TabsList>
          <TabsContent value="individual">
            {loading ? (
              <div className="text-center py-8">Loading...</div>
            ) : (
              <div className="space-y-4">
                {users.map((u, i) => (
                  <Card key={u.id} className="p-4">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-2xl font-bold w-8 text-center">{i + 1}.</span>
                      <span className="font-semibold flex-1 text-center">{u.name}</span>
                      <span className="text-xl font-mono font-bold">{u.points} pts</span>
                    </div>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
          <TabsContent value="group">
            <div className="flex gap-4 mb-4">
              <Button onClick={() => setShowCreate(true)} disabled={!!userGroupId}>
                Create Group
              </Button>
              <Button variant="outline" onClick={() => setShowJoin(true)} disabled={!!userGroupId}>
                Join Group
              </Button>
              {userGroupId && (
                <Button variant="destructive" onClick={handleLeaveGroup}>
                  Leave Group
                </Button>
              )}
            </div>
            {userGroupId && (
              <div className="mb-4 p-2 bg-yellow-100 text-yellow-800 rounded text-sm">
                You are already in a group and cannot join or create another.
              </div>
            )}
            {loading ? (
              <div className="text-center py-8">Loading...</div>
            ) : (
              <div className="space-y-4">
                {groups.map((g, i) => (
                  <Card key={g.id} className="p-4 relative">
                    <div className="flex items-center justify-between w-full">
                      <span className="text-2xl font-bold w-8 text-center">{i + 1}.</span>
                      <span className="font-semibold flex-1 text-center">{g.name}</span>
                      <span className="text-xl font-mono font-bold">{g.points} pts</span>
                    </div>
                    <div className="flex justify-center mt-1 mb-2">
                      {g.members.map((m) => (
                        <Avatar key={m.id} className="h-6 w-6 text-xs bg-muted flex items-center justify-center mx-0.5">
                          <span>{m.name[0]}</span>
                        </Avatar>
                      ))}
                    </div>
                    {(userGroupId === g.id || !userGroupId) && (
                      <div className="absolute bottom-3 right-3">
                        {userGroupId === g.id ? (
                          <Button variant="destructive" onClick={handleLeaveGroup}>
                            Leave
                          </Button>
                        ) : (
                          <Button onClick={() => handleJoinGroupDirect(g.id)}>
                            Join
                          </Button>
                        )}
                      </div>
                    )}
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>
        </Tabs>
      </div>
      {/* Side Panel: Prizes */}
      <div className="w-80">
        <h2 className="text-xl font-bold mb-4">Prizes of the Week</h2>
        <div className="space-y-4">
          {filteredPrizes.length === 0 && <div>No prizes this week.</div>}
          {filteredPrizes.map((p) => (
            <Card key={p.id} className="flex flex-col items-center p-4">
              <img src={p.image_url} alt={p.title} className="w-32 h-32 object-cover rounded mb-2" />
              <div className="font-semibold text-lg mb-1">{p.title}</div>
              <div className="text-sm text-muted-foreground mb-2">{p.description}</div>
            </Card>
          ))}
        </div>
      </div>
      {/* Create Group Dialog */}
      <Dialog open={showCreate} onOpenChange={setShowCreate}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Create a Group</DialogTitle>
          </DialogHeader>
          <input
            className="border rounded p-2 w-full mb-4"
            placeholder="Group name"
            value={newGroupName}
            onChange={(e) => setNewGroupName(e.target.value)}
            disabled={!!userGroupId}
          />
          <Button className="w-full" onClick={handleCreateGroup} disabled={!!userGroupId}>
            Create
          </Button>
        </DialogContent>
      </Dialog>
      {/* Join Group Dialog */}
      <Dialog open={showJoin} onOpenChange={setShowJoin}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Join a Group</DialogTitle>
          </DialogHeader>
          <input
            className="border rounded p-2 w-full mb-4"
            placeholder="Enter group code (UUID)"
            value={joinCode}
            onChange={(e) => setJoinCode(e.target.value)}
            disabled={!!userGroupId}
          />
          <Button className="w-full" onClick={handleJoinGroup} disabled={!!userGroupId}>
            Join
          </Button>
        </DialogContent>
      </Dialog>
    </div>
  );
} 