"use client";

import React from "react";
import { Settings, User, Building2, Shield, Bell, Palette, Key, Activity, Users } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function SettingsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight" style={{ fontFamily: "var(--font-display)" }}>Settings</h1>
        <p className="text-sm text-[var(--muted-fg)]">Manage your account, organization, and preferences.</p>
      </div>

      <Tabs defaultValue="profile" className="space-y-6">
        <TabsList className="flex-wrap">
          <TabsTrigger value="profile" className="gap-1.5"><User className="h-3.5 w-3.5" />Profile</TabsTrigger>
          <TabsTrigger value="organization" className="gap-1.5"><Building2 className="h-3.5 w-3.5" />Organization</TabsTrigger>
          <TabsTrigger value="security" className="gap-1.5"><Shield className="h-3.5 w-3.5" />Security</TabsTrigger>
          <TabsTrigger value="notifications" className="gap-1.5"><Bell className="h-3.5 w-3.5" />Notifications</TabsTrigger>
          <TabsTrigger value="appearance" className="gap-1.5"><Palette className="h-3.5 w-3.5" />Appearance</TabsTrigger>
        </TabsList>

        {/* Profile */}
        <TabsContent value="profile">
          <Card>
            <CardHeader><CardTitle>Profile Settings</CardTitle><CardDescription>Manage your personal information and preferences.</CardDescription></CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar className="h-20 w-20">
                  <AvatarFallback className="text-xl bg-gradient-to-br from-[var(--primary)] to-[var(--accent)] text-white">JD</AvatarFallback>
                </Avatar>
                <div>
                  <Button variant="outline" size="sm">Change Photo</Button>
                  <p className="text-xs text-[var(--muted-fg)] mt-1">JPG, PNG or GIF. Max 2MB.</p>
                </div>
              </div>
              <Separator />
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Full Name</Label><Input defaultValue="John Doe" /></div>
                <div className="space-y-2"><Label>Email</Label><Input defaultValue="john@transitops.io" type="email" /></div>
                <div className="space-y-2"><Label>Phone</Label><Input defaultValue="+1 (555) 123-4567" /></div>
                <div className="space-y-2">
                  <Label>Role</Label>
                  <div className="flex items-center gap-2 h-10"><Badge variant="info">Fleet Manager</Badge><span className="text-xs text-[var(--muted-fg)]">Contact admin to change</span></div>
                </div>
              </div>
              <div className="flex justify-end"><Button>Save Changes</Button></div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Organization */}
        <TabsContent value="organization">
          <Card>
            <CardHeader><CardTitle>Organization Settings</CardTitle><CardDescription>Manage your company profile and workspace.</CardDescription></CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2"><Label>Company Name</Label><Input defaultValue="TransitOps Demo Co." /></div>
                <div className="space-y-2"><Label>Industry</Label>
                  <Select defaultValue="logistics"><SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent><SelectItem value="logistics">Logistics & Transport</SelectItem><SelectItem value="delivery">Delivery Services</SelectItem><SelectItem value="freight">Freight</SelectItem></SelectContent>
                  </Select>
                </div>
                <div className="space-y-2"><Label>Fleet Size</Label><Input defaultValue="142" type="number" /></div>
                <div className="space-y-2"><Label>Location</Label><Input defaultValue="San Francisco, CA" /></div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2"><Users className="h-4 w-4" />Team Members</h4>
                <div className="space-y-3">
                  {[
                    { name: "John Doe", email: "john@transitops.io", role: "Admin" },
                    { name: "Sarah Chen", email: "sarah@transitops.io", role: "Fleet Manager" },
                    { name: "Mike Wilson", email: "mike@transitops.io", role: "Dispatcher" },
                  ].map((member) => (
                    <div key={member.email} className="flex items-center justify-between py-2">
                      <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8"><AvatarFallback className="text-xs bg-[var(--muted)]">{member.name.split(" ").map(n => n[0]).join("")}</AvatarFallback></Avatar>
                        <div>
                          <p className="text-sm font-medium">{member.name}</p>
                          <p className="text-xs text-[var(--muted-fg)]">{member.email}</p>
                        </div>
                      </div>
                      <Badge variant="secondary" className="text-[10px]">{member.role}</Badge>
                    </div>
                  ))}
                </div>
                <Button variant="outline" size="sm" className="mt-3">Invite Member</Button>
              </div>
              <div className="flex justify-end"><Button>Save Changes</Button></div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Security */}
        <TabsContent value="security">
          <Card>
            <CardHeader><CardTitle>Security Settings</CardTitle><CardDescription>Manage password, sessions, and API keys.</CardDescription></CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-3">Change Password</h4>
                <div className="grid gap-4 sm:grid-cols-2 max-w-md">
                  <div className="space-y-2 sm:col-span-2"><Label>Current Password</Label><Input type="password" /></div>
                  <div className="space-y-2"><Label>New Password</Label><Input type="password" /></div>
                  <div className="space-y-2"><Label>Confirm New Password</Label><Input type="password" /></div>
                </div>
                <Button size="sm" className="mt-4">Update Password</Button>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2"><Key className="h-4 w-4" />API Keys</h4>
                <div className="rounded-xl border border-[var(--border-color)] p-4 space-y-3">
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm font-medium">Production Key</p><p className="text-xs text-[var(--muted-fg)] font-mono">sk-prod-****-****-****-7f3a</p></div>
                    <Button variant="outline" size="sm">Regenerate</Button>
                  </div>
                  <Separator />
                  <div className="flex items-center justify-between">
                    <div><p className="text-sm font-medium">Development Key</p><p className="text-xs text-[var(--muted-fg)] font-mono">sk-dev-****-****-****-2b1c</p></div>
                    <Button variant="outline" size="sm">Regenerate</Button>
                  </div>
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-3 flex items-center gap-2"><Activity className="h-4 w-4" />Recent Activity</h4>
                <div className="space-y-2 text-xs">
                  {[
                    { action: "Login from Chrome on macOS", time: "2 hours ago", ip: "192.168.1.42" },
                    { action: "Password changed", time: "3 days ago", ip: "192.168.1.42" },
                    { action: "API key generated", time: "1 week ago", ip: "10.0.0.1" },
                  ].map((log, i) => (
                    <div key={i} className="flex items-center justify-between py-2 border-b border-[var(--border-color)] last:border-0">
                      <span>{log.action}</span>
                      <div className="flex items-center gap-3 text-[var(--muted-fg)]">
                        <span>{log.ip}</span>
                        <span>{log.time}</span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Notifications */}
        <TabsContent value="notifications">
          <Card>
            <CardHeader><CardTitle>Notification Preferences</CardTitle><CardDescription>Control how and when you receive notifications.</CardDescription></CardHeader>
            <CardContent className="space-y-6">
              {[
                { title: "Trip Dispatched", desc: "When a new trip is dispatched" },
                { title: "Trip Completed", desc: "When a trip is marked complete" },
                { title: "Maintenance Due", desc: "Vehicle maintenance reminders" },
                { title: "License Expiry", desc: "Driver license expiry warnings" },
                { title: "Fuel Anomaly", desc: "AI-detected fuel consumption anomalies" },
                { title: "Weekly Reports", desc: "Automated weekly fleet summary" },
              ].map((item) => (
                <div key={item.title} className="flex items-center justify-between">
                  <div><p className="text-sm font-medium">{item.title}</p><p className="text-xs text-[var(--muted-fg)]">{item.desc}</p></div>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center gap-2"><Label className="text-xs text-[var(--muted-fg)]">Email</Label><Switch defaultChecked /></div>
                    <div className="flex items-center gap-2"><Label className="text-xs text-[var(--muted-fg)]">Push</Label><Switch defaultChecked /></div>
                  </div>
                </div>
              ))}
              <div className="flex justify-end"><Button>Save Preferences</Button></div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Appearance */}
        <TabsContent value="appearance">
          <Card>
            <CardHeader><CardTitle>Appearance</CardTitle><CardDescription>Customize the look and feel of your dashboard.</CardDescription></CardHeader>
            <CardContent className="space-y-6">
              <div>
                <h4 className="text-sm font-medium mb-3">Theme</h4>
                <div className="grid grid-cols-3 gap-4 max-w-sm">
                  {["Light", "Dark", "System"].map((theme) => (
                    <button key={theme} className="rounded-xl border-2 border-[var(--border-color)] p-4 text-center text-sm font-medium transition-all hover:border-[var(--primary)] focus:border-[var(--primary)] cursor-pointer">
                      <div className={`mx-auto mb-2 h-8 w-8 rounded-lg ${theme === "Light" ? "bg-white border border-gray-200" : theme === "Dark" ? "bg-slate-900" : "bg-gradient-to-br from-white to-slate-900"}`} />
                      {theme}
                    </button>
                  ))}
                </div>
              </div>
              <Separator />
              <div>
                <h4 className="text-sm font-medium mb-3">Sidebar</h4>
                <div className="flex items-center justify-between max-w-sm">
                  <div><p className="text-sm">Compact sidebar</p><p className="text-xs text-[var(--muted-fg)]">Use a narrower sidebar layout</p></div>
                  <Switch />
                </div>
              </div>
              <div className="flex justify-end"><Button>Save Preferences</Button></div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
