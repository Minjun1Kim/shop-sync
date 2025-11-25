'use client';

import { useState, useEffect, useRef } from 'react';
import { createClient } from '@/lib/supabase/client';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '@/components/ui/dialog';
import {
  User,
  Mail,
  CreditCard,
  QrCode,
  Star,
  Gift,
  Edit,
  Camera,
  TrendingUp,
} from 'lucide-react';
import JsBarcode from 'jsbarcode';
import { supabaseClient } from '@/lib/supabase/client';

interface UserProfile {
  id: string;
  email: string;
  username: string;
  avatar_url?: string;
  points: number;
}

export default function ProfilePage() {
  const [user, setUser] = useState<UserProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [editingUsername, setEditingUsername] = useState(false);
  const [newUsername, setNewUsername] = useState('');
  const [uploading, setUploading] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const barcodeRef = useRef<SVGSVGElement>(null);
  const barcodeFullscreenRef = useRef<SVGSVGElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [usernameError, setUsernameError] = useState('');

  useEffect(() => {
    fetchUserProfile();
  }, []);

  useEffect(() => {
    if (user && barcodeRef.current) {
      generateBarcode(user.id, barcodeRef.current, true);
    }
  }, [user]);

  useEffect(() => {
    if (user && dialogOpen && barcodeFullscreenRef.current) {
      // Small delay to ensure the dialog has fully rendered
      setTimeout(() => {
        if (barcodeFullscreenRef.current) {
          generateBarcode(user.id, barcodeFullscreenRef.current, false);
        }
      }, 100);
    }
  }, [user, dialogOpen]);

  const fetchUserProfile = async () => {
    try {
      const supabase = supabaseClient;
      const {
        data: { user: authUser },
      } = await supabase.auth.getUser();

      if (authUser) {
        // Fetch username from users table
        const { data: userRow } = await supabase
          .from('users')
          .select('name')
          .eq('id', authUser.id)
          .single();
        // Simulate user profile with rewards points
        const profileData: UserProfile = {
          id: authUser.id,
          email: authUser.email || '',
          username: userRow?.name || 'User',
          avatar_url: authUser.user_metadata?.avatar_url,
          points: Math.floor(Math.random() * 5000) + 100, // Random points for demo
        };
        setUser(profileData);
        setNewUsername(profileData.username);
      }
    } catch (error) {
      console.error('Error fetching user profile:', error);
    } finally {
      setLoading(false);
    }
  };

  const generateBarcode = (
    userId: string,
    svgElement: SVGSVGElement,
    isCompact: boolean
  ) => {
    const config = isCompact
      ? {
          format: 'CODE128',
          width: 0.8,
          height: 50,
          displayValue: true,
          fontSize: 10,
          textPosition: 'bottom',
          margin: 5,
          background: '#ffffff',
          lineColor: '#000000',
        }
      : {
          format: 'CODE128',
          width: 2,
          height: 80,
          displayValue: true,
          fontSize: 14,
          textPosition: 'bottom',
          margin: 10,
          background: '#ffffff',
          lineColor: '#000000',
        };

    JsBarcode(svgElement, userId, config);
  };

  const updateUsername = async () => {
    if (!user || !newUsername.trim()) return;
    setUsernameError('');
    // Check for unique username
    const { data: existing } = await supabaseClient
      .from('users')
      .select('id')
      .eq('name', newUsername.trim())
      .neq('id', user.id)
      .single();
    if (existing) {
      setUsernameError('Username is already taken. Please choose another.');
      return;
    }
    try {
      await supabaseClient
        .from('users')
        .update({ name: newUsername.trim() })
        .eq('id', user.id);
      setUser({ ...user, username: newUsername.trim() });
      setEditingUsername(false);
    } catch (error) {
      setUsernameError('Error updating username.');
    }
  };

  const uploadAvatar = async (event: React.ChangeEvent<HTMLInputElement>) => {
    try {
      setUploading(true);

      if (!event.target.files || event.target.files.length === 0) {
        return;
      }

      const file = event.target.files[0];
      const fileExt = file.name.split('.').pop();
      const fileName = `${user?.id}.${fileExt}`;

      const supabase = createClient();

      // Upload to Supabase storage (you'll need to set up a bucket)
      const { data, error } = await supabase.storage
        .from('avatars')
        .upload(fileName, file, { upsert: true });

      if (error) {
        console.error('Error uploading avatar:', error);
        return;
      }

      // Get public URL
      const {
        data: { publicUrl },
      } = supabase.storage.from('avatars').getPublicUrl(fileName);

      // Update user metadata
      await supabase.auth.updateUser({
        data: { avatar_url: publicUrl },
      });

      if (user) {
        setUser({ ...user, avatar_url: publicUrl });
      }
    } catch (error) {
      console.error('Error uploading avatar:', error);
    } finally {
      setUploading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Card className="w-96">
          <CardContent className="pt-6">
            <p className="text-center text-muted-foreground">
              Please sign in to view your profile.
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background to-secondary/20 p-4">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header */}
        <div className="text-center py-8">
          <h1 className="text-4xl font-bold mb-2">My Profile</h1>
          <p className="text-muted-foreground">
            Manage your account and rewards
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Personal Information Card */}
          <Card className="h-fit">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="h-5 w-5" />
                Personal Information
              </CardTitle>
              <CardDescription>Manage your profile details</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              {/* Avatar Section */}
              <div className="flex flex-col items-center space-y-4">
                <div className="relative">
                  <Avatar className="h-24 w-24">
                    <AvatarImage src={user.avatar_url} alt={user.username} />
                    <AvatarFallback className="text-lg">
                      {user.username.charAt(0).toUpperCase()}
                    </AvatarFallback>
                  </Avatar>
                  <Button
                    size="sm"
                    variant="secondary"
                    className="absolute -bottom-2 -right-2 h-8 w-8 rounded-full p-0"
                    onClick={() => fileInputRef.current?.click()}
                    disabled={uploading}
                  >
                    <Camera className="h-4 w-4" />
                  </Button>
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={uploadAvatar}
                    className="hidden"
                  />
                </div>
                {uploading && (
                  <p className="text-sm text-muted-foreground">Uploading...</p>
                )}
              </div>

              <Separator />

              {/* Username */}
              <div className="space-y-2">
                <Label htmlFor="username">Username</Label>
                <div className="flex gap-2">
                  {editingUsername ? (
                    <>
                      <Input
                        id="username"
                        value={newUsername}
                        onChange={(e) => setNewUsername(e.target.value)}
                        placeholder="Enter username"
                      />
                      <Button onClick={updateUsername} size="sm">
                        Save
                      </Button>
                      <Button
                        onClick={() => {
                          setEditingUsername(false);
                          setNewUsername(user.username);
                        }}
                        variant="outline"
                        size="sm"
                      >
                        Cancel
                      </Button>
                    </>
                  ) : (
                    <>
                      <Input value={user.username} readOnly />
                      <Button
                        onClick={() => setEditingUsername(true)}
                        variant="outline"
                        size="sm"
                      >
                        <Edit className="h-4 w-4" />
                      </Button>
                    </>
                  )}
                </div>
                {usernameError && (
                  <p className="text-xs text-red-600">{usernameError}</p>
                )}
              </div>

              {/* Email (Read-only) */}
              <div className="space-y-2">
                <Label htmlFor="email" className="flex items-center gap-2">
                  <Mail className="h-4 w-4" />
                  Email
                </Label>
                <Input
                  id="email"
                  value={user.email}
                  readOnly
                  className="bg-muted cursor-not-allowed"
                />
                <p className="text-xs text-muted-foreground">
                  Email cannot be changed from this page
                </p>
              </div>

              {/* User ID */}
              <div className="space-y-2">
                <Label htmlFor="userId">User ID</Label>
                <Input
                  id="userId"
                  value={user.id}
                  readOnly
                  className="bg-muted cursor-not-allowed font-mono text-xs"
                />
              </div>
            </CardContent>
          </Card>

          {/* Rewards Card */}
          <div className="space-y-6">
            {/* Rewards Card */}
            <Card className="bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5" />
                  Rewards Card
                </CardTitle>
                <CardDescription>
                  Your loyalty rewards and points
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Card Design */}
                <div className="bg-gradient-to-r from-primary to-primary/80 rounded-lg p-6 text-primary-foreground">
                  <div className="flex justify-between items-start mb-4">
                    <div>
                      <p className="text-sm opacity-90">Rewards Member</p>
                      <p className="text-xl font-bold">{user.username}</p>
                    </div>
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 fill-current" />
                      <span className="text-sm font-medium">GOLD</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <p className="text-sm opacity-90">Card ID</p>
                    <p className="font-mono text-lg tracking-wider">
                      {user.id.slice(0, 16)}...
                    </p>
                  </div>

                  <div className="mt-4 pt-4 border-t border-primary-foreground/20">
                    <div className="flex justify-between items-center">
                      <div>
                        <p className="text-sm opacity-90">Available Points</p>
                        <p className="text-2xl font-bold">
                          {user.points.toLocaleString()}
                        </p>
                      </div>
                      <Gift className="h-8 w-8 opacity-80" />
                    </div>
                  </div>
                </div>

                {/* Points Status */}
                <div className="grid grid-cols-2 gap-4">
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <p className="text-2xl font-bold text-primary">
                      {user.points}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Current Points
                    </p>
                  </div>
                  <div className="text-center p-3 bg-secondary/50 rounded-lg">
                    <p className="text-2xl font-bold text-green-600">
                      {Math.floor(user.points / 100)}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      Rewards Available
                    </p>
                  </div>
                </div>

                {/* Membership Badge */}
                <div className="flex justify-center">
                  <Badge variant="secondary" className="px-4 py-2">
                    <Star className="h-4 w-4 mr-2 fill-current text-yellow-500" />
                    Gold Member
                  </Badge>
                </div>
              </CardContent>
            </Card>

            {/* Barcode Card */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <QrCode className="h-5 w-5" />
                  Scan to Earn
                </CardTitle>
                <CardDescription>
                  Show this barcode at checkout to earn points
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col items-center space-y-4">
                  <div className="bg-white p-4 rounded-lg border-2 border-dashed border-muted-foreground/30 w-full max-w-sm overflow-hidden">
                    <div className="flex justify-center">
                      <svg ref={barcodeRef} className="max-w-full h-auto"></svg>
                    </div>
                  </div>
                  <p className="text-xs text-muted-foreground text-center">
                    Present this barcode to earn points on your purchases
                  </p>

                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button variant="outline" className="w-full">
                        <QrCode className="h-4 w-4 mr-2" />
                        View Fullscreen
                      </Button>
                    </DialogTrigger>
                    <DialogContent className="max-w-md">
                      <DialogHeader>
                        <DialogTitle>Rewards Barcode</DialogTitle>
                        <DialogDescription>
                          Show this barcode to the cashier
                        </DialogDescription>
                      </DialogHeader>
                      <div className="flex flex-col items-center space-y-4 py-4">
                        <div className="bg-white p-6 rounded-lg max-w-sm w-full overflow-hidden">
                          <div className="flex justify-center">
                            <svg
                              ref={barcodeFullscreenRef}
                              className="max-w-full h-auto"
                            ></svg>
                          </div>
                        </div>
                        <p className="text-sm text-center text-muted-foreground">
                          Card ID: {user.id}
                        </p>
                      </div>
                    </DialogContent>
                  </Dialog>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Year in Review Section */}
        <Card className="bg-gradient-to-br from-purple-500/10 to-pink-500/10 border-purple-200/30">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="h-5 w-5" />
              Year in Review
            </CardTitle>
            <CardDescription>
              Discover your shopping journey and achievements
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-center space-y-4">
              <div className="space-y-2">
                <h3 className="text-lg font-semibold">
                  Ready to see your 2024 Wrapped?
                </h3>
                <p className="text-muted-foreground text-sm">
                  Explore your shopping habits, favorite products, and rewards
                  earned this year
                </p>
              </div>
              <Link href="/wrapped">
                <Button
                  size="lg"
                  className="w-full sm:w-auto bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700"
                >
                  <TrendingUp className="h-4 w-4 mr-2" />
                  View My 2024 Wrapped
                </Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
