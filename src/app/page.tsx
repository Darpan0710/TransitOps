"use client";

import React from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  Truck,
  Route,
  BarChart3,
  Shield,
  Sparkles,
  Zap,
  ArrowRight,
  Check,
  Star,
  Users,
  Fuel,
  Wrench,
  TrendingUp,
  MapPin,
  Brain,
  ChevronRight,
  Play,
  Globe,
  Clock,
  Target,
  Cpu,
} from "lucide-react";

const fadeInUp = {
  initial: { opacity: 0, y: 30 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease: "easeOut" },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], [0, -50]);

  return (
    <div className="min-h-screen bg-[var(--bg)] overflow-hidden">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-[var(--border-color)]/50 bg-[var(--bg)]/80 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl gradient-primary">
              <Zap className="h-5 w-5 text-white" />
            </div>
            <span className="text-xl font-bold tracking-tight">
              Transit<span className="text-[var(--primary)]">Ops</span>
            </span>
          </Link>

          <div className="hidden items-center gap-8 md:flex">
            <a href="#features" className="text-sm text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors">Features</a>
            <a href="#ai" className="text-sm text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors">AI</a>
            <a href="#pricing" className="text-sm text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors">Pricing</a>
            <a href="#testimonials" className="text-sm text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors">Reviews</a>
          </div>

          <div className="flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">Sign in</Button>
            </Link>
            <Link href="/login">
              <Button size="sm" className="gap-1.5">
                Get Started <ArrowRight className="h-3.5 w-3.5" />
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-32">
        <div className="hero-gradient absolute inset-0" />
        {/* Animated grid */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--border-color)_1px,transparent_1px),linear-gradient(to_bottom,var(--border-color)_1px,transparent_1px)] bg-[size:4rem_4rem] opacity-30" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="initial"
            animate="animate"
            variants={stagger}
            className="mx-auto max-w-4xl text-center"
          >
            <motion.div variants={fadeInUp}>
              <Badge variant="outline" className="mb-6 gap-1.5 px-4 py-1.5 text-sm border-[var(--primary)]/30 bg-[var(--primary)]/5">
                <Sparkles className="h-3.5 w-3.5 text-[var(--primary)]" />
                AI-Powered Fleet Intelligence
              </Badge>
            </motion.div>

            <motion.h1
              variants={fadeInUp}
              className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-7xl"
              style={{ fontFamily: "var(--font-display)" }}
            >
              Smarter Fleet.{" "}
              <span className="bg-gradient-to-r from-[var(--primary)] via-[var(--accent)] to-[var(--secondary)] bg-clip-text text-transparent">
                Faster Logistics.
              </span>
            </motion.h1>

            <motion.p
              variants={fadeInUp}
              className="mt-6 text-lg text-[var(--muted-fg)] sm:text-xl max-w-2xl mx-auto leading-relaxed"
            >
              The enterprise platform that combines real-time fleet management with AI-powered
              insights to optimize routes, predict maintenance, and reduce costs by up to 30%.
            </motion.p>

            <motion.div
              variants={fadeInUp}
              className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4"
            >
              <Link href="/dashboard">
                <Button size="xl" className="gap-2 shadow-lg shadow-[var(--primary)]/25">
                  Launch Dashboard
                  <ArrowRight className="h-5 w-5" />
                </Button>
              </Link>
              <Button variant="outline" size="xl" className="gap-2">
                <Play className="h-4 w-4" />
                Watch Demo
              </Button>
            </motion.div>

            <motion.div
              variants={fadeInUp}
              className="mt-12 flex items-center justify-center gap-8 text-sm text-[var(--muted-fg)]"
            >
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--success)]" />
                Free 14-day trial
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--success)]" />
                No credit card
              </div>
              <div className="flex items-center gap-2">
                <Check className="h-4 w-4 text-[var(--success)]" />
                Enterprise ready
              </div>
            </motion.div>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
            className="relative mt-20 mx-auto max-w-6xl"
          >
            <div className="relative rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-premium-xl overflow-hidden">
              {/* Fake browser chrome */}
              <div className="flex items-center gap-2 border-b border-[var(--border-color)] bg-[var(--muted)] px-4 py-3">
                <div className="flex gap-1.5">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-amber-400" />
                  <div className="h-3 w-3 rounded-full bg-emerald-400" />
                </div>
                <div className="flex-1 mx-8">
                  <div className="mx-auto h-6 max-w-md rounded-md bg-[var(--card-bg)] border border-[var(--border-color)] flex items-center justify-center text-xs text-[var(--muted-fg)]">
                    app.transitops.io/dashboard
                  </div>
                </div>
              </div>
              {/* Dashboard mock content */}
              <div className="p-6 space-y-4">
                <div className="grid grid-cols-4 gap-4">
                  {[
                    { label: "Active Vehicles", value: "142", change: "+12%", color: "bg-blue-500" },
                    { label: "Active Trips", value: "38", change: "+8%", color: "bg-emerald-500" },
                    { label: "Fuel Efficiency", value: "8.4 km/L", change: "+5%", color: "bg-amber-500" },
                    { label: "Revenue", value: "$284K", change: "+18%", color: "bg-purple-500" },
                  ].map((stat) => (
                    <div key={stat.label} className="rounded-xl border border-[var(--border-color)] bg-[var(--card-bg)] p-4">
                      <div className="flex items-center justify-between">
                        <p className="text-xs text-[var(--muted-fg)]">{stat.label}</p>
                        <div className={`h-2 w-2 rounded-full ${stat.color}`} />
                      </div>
                      <p className="mt-2 text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-emerald-500">{stat.change}</p>
                    </div>
                  ))}
                </div>
                <div className="grid grid-cols-3 gap-4">
                  <div className="col-span-2 h-48 rounded-xl border border-[var(--border-color)] bg-[var(--muted)]/50 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-[var(--muted-fg)]">
                      <BarChart3 className="h-8 w-8" />
                      <span className="text-xs">Fleet Analytics</span>
                    </div>
                  </div>
                  <div className="h-48 rounded-xl border border-[var(--border-color)] bg-[var(--muted)]/50 flex items-center justify-center">
                    <div className="flex flex-col items-center gap-2 text-[var(--muted-fg)]">
                      <MapPin className="h-8 w-8" />
                      <span className="text-xs">Live Map</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* Glow effect behind dashboard */}
            <div className="absolute -inset-4 -z-10 bg-gradient-to-r from-[var(--primary)]/10 via-[var(--accent)]/10 to-[var(--secondary)]/10 blur-3xl rounded-3xl" />
          </motion.div>
        </div>
      </section>

      {/* Logos / Social Proof */}
      <section className="border-y border-[var(--border-color)] bg-[var(--muted)]/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="text-center text-sm font-medium text-[var(--muted-fg)] mb-8">
            Trusted by 500+ logistics companies worldwide
          </p>
          <div className="flex items-center justify-center gap-12 flex-wrap opacity-40">
            {["FedEx", "DHL", "UPS", "Maersk", "XPO Logistics", "J.B. Hunt"].map((name) => (
              <span key={name} className="text-xl font-bold text-[var(--fg)]">{name}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-16"
          >
            <Badge variant="outline" className="mb-4 gap-1.5">
              <Target className="h-3.5 w-3.5" />
              Platform Features
            </Badge>
            <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl" style={{ fontFamily: "var(--font-display)" }}>
              Everything you need to manage{" "}
              <span className="text-[var(--primary)]">your fleet</span>
            </h2>
            <p className="mt-4 text-lg text-[var(--muted-fg)] max-w-2xl mx-auto">
              A complete suite of tools designed for modern logistics operations — from dispatch to delivery.
            </p>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: Truck,
                title: "Fleet Management",
                description: "Track every vehicle in your fleet. Monitor status, maintenance schedules, and utilization in real-time.",
                color: "bg-blue-500",
              },
              {
                icon: Users,
                title: "Driver Management",
                description: "Manage driver profiles, licenses, safety scores, and availability with automated compliance checks.",
                color: "bg-emerald-500",
              },
              {
                icon: Route,
                title: "Trip Planning",
                description: "Create and dispatch trips with intelligent route optimization, capacity validation, and ETA calculation.",
                color: "bg-purple-500",
              },
              {
                icon: Wrench,
                title: "Maintenance Tracking",
                description: "Schedule preventive maintenance, track repair costs, and receive AI-powered maintenance predictions.",
                color: "bg-amber-500",
              },
              {
                icon: Fuel,
                title: "Fuel Analytics",
                description: "Monitor fuel consumption, detect anomalies, and optimize fuel efficiency across your entire fleet.",
                color: "bg-teal-500",
              },
              {
                icon: BarChart3,
                title: "Reports & Analytics",
                description: "Interactive dashboards with ROI analysis, fleet utilization metrics, and exportable reports.",
                color: "bg-rose-500",
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="group h-full card-hover border-[var(--border-color)] hover:border-[var(--primary)]/30">
                  <CardContent className="p-6">
                    <div className={`mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl ${feature.color} text-white shadow-lg shadow-${feature.color}/25`}>
                      <feature.icon className="h-6 w-6" />
                    </div>
                    <h3 className="text-lg font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-[var(--muted-fg)] leading-relaxed">
                      {feature.description}
                    </p>
                    <div className="mt-4 flex items-center text-sm font-medium text-[var(--primary)] opacity-0 group-hover:opacity-100 transition-opacity">
                      Learn more <ChevronRight className="h-4 w-4 ml-1" />
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* AI Section */}
      <section id="ai" className="py-24 lg:py-32 bg-[var(--muted)]/30 border-y border-[var(--border-color)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-16 lg:grid-cols-2 lg:items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <Badge variant="purple" className="mb-4 gap-1.5">
                <Brain className="h-3.5 w-3.5" />
                AI-Powered
              </Badge>
              <h2 className="text-3xl font-bold sm:text-4xl lg:text-5xl mb-6" style={{ fontFamily: "var(--font-display)" }}>
                Intelligence that{" "}
                <span className="bg-gradient-to-r from-[var(--accent)] to-[var(--primary)] bg-clip-text text-transparent">
                  drives results
                </span>
              </h2>
              <p className="text-lg text-[var(--muted-fg)] mb-8 leading-relaxed">
                Our AI doesn&apos;t replace your team — it empowers them. Get actionable insights,
                predictive analytics, and natural language control over your fleet operations.
              </p>

              <div className="space-y-4">
                {[
                  { icon: Sparkles, title: "Natural Language Trip Creation", desc: "Just describe the trip in plain English — AI handles the rest." },
                  { icon: TrendingUp, title: "Predictive Maintenance", desc: "Know when vehicles need service before they break down." },
                  { icon: Brain, title: "Fleet Health Summaries", desc: "Get AI-generated insights on your fleet performance daily." },
                  { icon: Cpu, title: "Chat with Your Reports", desc: "Ask questions about your data in natural language and get instant answers." },
                ].map((item) => (
                  <div key={item.title} className="flex gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent)]/10 text-[var(--accent)]">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-semibold">{item.title}</h4>
                      <p className="text-sm text-[var(--muted-fg)]">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="relative"
            >
              {/* AI Chat Mock */}
              <div className="rounded-2xl border border-[var(--border-color)] bg-[var(--card-bg)] shadow-premium-xl overflow-hidden">
                <div className="border-b border-[var(--border-color)] px-5 py-3 flex items-center gap-2">
                  <Sparkles className="h-4 w-4 text-[var(--accent)]" />
                  <span className="font-semibold text-sm">AI Assistant</span>
                  <Badge variant="purple" className="ml-auto text-[10px]">Beta</Badge>
                </div>
                <div className="p-5 space-y-4">
                  {/* User message */}
                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl rounded-br-md bg-[var(--primary)] px-4 py-2.5 text-sm text-white">
                      Which vehicle has the worst fuel efficiency this month?
                    </div>
                  </div>
                  {/* AI response */}
                  <div className="flex justify-start">
                    <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-[var(--muted)] px-4 py-2.5 text-sm space-y-2">
                      <p>Based on this month&apos;s data, <strong>TRK-012</strong> has the lowest fuel efficiency at <strong>4.2 km/L</strong>, which is 38% below fleet average.</p>
                      <p className="text-[var(--muted-fg)] text-xs">Recommended: Schedule a fuel system inspection. Similar vehicles improved by 22% after maintenance.</p>
                    </div>
                  </div>
                  {/* User message */}
                  <div className="flex justify-end">
                    <div className="max-w-[80%] rounded-2xl rounded-br-md bg-[var(--primary)] px-4 py-2.5 text-sm text-white">
                      Create a trip from Mumbai to Delhi with 450kg cargo
                    </div>
                  </div>
                  {/* AI response */}
                  <div className="flex justify-start">
                    <div className="max-w-[80%] rounded-2xl rounded-bl-md bg-[var(--muted)] px-4 py-2.5 text-sm space-y-2">
                      <p>✅ Trip draft created:</p>
                      <div className="rounded-lg bg-[var(--card-bg)] border border-[var(--border-color)] p-3 text-xs space-y-1">
                        <div className="flex justify-between"><span className="text-[var(--muted-fg)]">Route</span><span>Mumbai → Delhi</span></div>
                        <div className="flex justify-between"><span className="text-[var(--muted-fg)]">Distance</span><span>1,422 km</span></div>
                        <div className="flex justify-between"><span className="text-[var(--muted-fg)]">Cargo</span><span>450 kg</span></div>
                        <div className="flex justify-between"><span className="text-[var(--muted-fg)]">Vehicle</span><span>VAN-05 (500kg cap)</span></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="border-t border-[var(--border-color)] px-4 py-3 flex items-center gap-2">
                  <div className="flex-1 rounded-lg bg-[var(--muted)] px-3 py-2 text-sm text-[var(--muted-fg)]">
                    Ask anything about your fleet...
                  </div>
                  <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[var(--primary)] text-white">
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
              {/* Glow */}
              <div className="absolute -inset-4 -z-10 bg-gradient-to-r from-[var(--accent)]/10 to-[var(--primary)]/10 blur-3xl rounded-3xl" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { value: "500+", label: "Companies", icon: Globe },
              { value: "12K+", label: "Vehicles Managed", icon: Truck },
              { value: "2.4M", label: "Trips Completed", icon: Route },
              { value: "99.9%", label: "Uptime", icon: Clock },
            ].map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[var(--primary)]/10 text-[var(--primary)] mb-4">
                  <stat.icon className="h-7 w-7" />
                </div>
                <p className="text-4xl font-bold" style={{ fontFamily: "var(--font-display)" }}>{stat.value}</p>
                <p className="mt-1 text-sm text-[var(--muted-fg)]">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section id="pricing" className="py-24 lg:py-32 bg-[var(--muted)]/30 border-y border-[var(--border-color)]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
              Simple, transparent pricing
            </h2>
            <p className="mt-4 text-lg text-[var(--muted-fg)]">
              Start free. Scale as you grow. No hidden fees.
            </p>
          </motion.div>

          <div className="grid gap-8 lg:grid-cols-3 max-w-5xl mx-auto">
            {[
              {
                name: "Starter",
                price: "$49",
                desc: "For small fleets getting started",
                features: ["Up to 25 vehicles", "5 users", "Basic analytics", "Email support", "CSV export"],
                cta: "Start Free Trial",
                popular: false,
              },
              {
                name: "Professional",
                price: "$149",
                desc: "For growing logistics operations",
                features: ["Up to 100 vehicles", "25 users", "AI-powered insights", "Route optimization", "Priority support", "API access", "Custom reports"],
                cta: "Start Free Trial",
                popular: true,
              },
              {
                name: "Enterprise",
                price: "Custom",
                desc: "For large-scale fleet operations",
                features: ["Unlimited vehicles", "Unlimited users", "Advanced AI features", "Dedicated support", "Custom integrations", "SLA guarantee", "On-premise option"],
                cta: "Contact Sales",
                popular: false,
              },
            ].map((plan, i) => (
              <motion.div
                key={plan.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className={`relative h-full ${plan.popular ? "border-[var(--primary)] shadow-premium-xl scale-105" : ""}`}>
                  {plan.popular && (
                    <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                      <Badge className="bg-[var(--primary)] text-white shadow-lg">Most Popular</Badge>
                    </div>
                  )}
                  <CardContent className="p-8">
                    <h3 className="text-lg font-semibold">{plan.name}</h3>
                    <p className="mt-1 text-sm text-[var(--muted-fg)]">{plan.desc}</p>
                    <div className="mt-6">
                      <span className="text-4xl font-bold" style={{ fontFamily: "var(--font-display)" }}>{plan.price}</span>
                      {plan.price !== "Custom" && <span className="text-[var(--muted-fg)]">/month</span>}
                    </div>
                    <Button className="mt-6 w-full" variant={plan.popular ? "default" : "outline"}>
                      {plan.cta}
                    </Button>
                    <ul className="mt-8 space-y-3">
                      {plan.features.map((f) => (
                        <li key={f} className="flex items-center gap-2 text-sm">
                          <Check className="h-4 w-4 text-[var(--success)] shrink-0" />
                          {f}
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section id="testimonials" className="py-24 lg:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl font-bold sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
              Loved by logistics teams
            </h2>
          </motion.div>

          <div className="grid gap-6 md:grid-cols-3">
            {[
              {
                quote: "TransitOps reduced our fuel costs by 23% in the first quarter. The AI insights are incredibly actionable.",
                author: "Sarah Chen",
                role: "Fleet Manager, Pacific Freight",
                rating: 5,
              },
              {
                quote: "The natural language trip creation is a game-changer. Our dispatchers save 2 hours daily on average.",
                author: "Michael Rodriguez",
                role: "Operations Director, Swift Cargo",
                rating: 5,
              },
              {
                quote: "Finally a logistics platform that doesn't feel like it was built in 2005. Clean, fast, and genuinely intelligent.",
                author: "Priya Sharma",
                role: "CTO, IndiaMovers",
                rating: 5,
              },
            ].map((testimonial, i) => (
              <motion.div
                key={testimonial.author}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
              >
                <Card className="h-full">
                  <CardContent className="p-6">
                    <div className="flex gap-0.5 mb-4">
                      {Array.from({ length: testimonial.rating }).map((_, j) => (
                        <Star key={j} className="h-4 w-4 fill-amber-400 text-amber-400" />
                      ))}
                    </div>
                    <p className="text-sm leading-relaxed text-[var(--fg)] mb-6">
                      &ldquo;{testimonial.quote}&rdquo;
                    </p>
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full gradient-primary text-white text-sm font-bold">
                        {testimonial.author.split(" ").map(n => n[0]).join("")}
                      </div>
                      <div>
                        <p className="text-sm font-semibold">{testimonial.author}</p>
                        <p className="text-xs text-[var(--muted-fg)]">{testimonial.role}</p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 lg:py-32">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative rounded-3xl gradient-primary p-12 lg:p-16 overflow-hidden"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:2rem_2rem]" />
            <div className="relative">
              <h2 className="text-3xl font-bold text-white sm:text-4xl" style={{ fontFamily: "var(--font-display)" }}>
                Ready to optimize your fleet?
              </h2>
              <p className="mt-4 text-lg text-white/80">
                Join 500+ companies already saving time and money with TransitOps.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/dashboard">
                  <Button size="xl" className="bg-white text-[var(--primary)] hover:bg-white/90 shadow-xl gap-2">
                    Get Started Free <ArrowRight className="h-5 w-5" />
                  </Button>
                </Link>
                <Button size="xl" variant="outline" className="border-white/30 text-white hover:bg-white/10">
                  Schedule a Demo
                </Button>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[var(--border-color)] bg-[var(--muted)]/30 py-12">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-8 md:grid-cols-4">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg gradient-primary">
                  <Zap className="h-4 w-4 text-white" />
                </div>
                <span className="text-lg font-bold">Transit<span className="text-[var(--primary)]">Ops</span></span>
              </div>
              <p className="text-sm text-[var(--muted-fg)]">
                AI-powered fleet management for modern logistics companies.
              </p>
            </div>
            {[
              { title: "Product", links: ["Features", "Pricing", "Changelog", "Roadmap"] },
              { title: "Company", links: ["About", "Blog", "Careers", "Contact"] },
              { title: "Legal", links: ["Privacy", "Terms", "Security", "Status"] },
            ].map((col) => (
              <div key={col.title}>
                <h4 className="font-semibold mb-3 text-sm">{col.title}</h4>
                <ul className="space-y-2">
                  {col.links.map((link) => (
                    <li key={link}>
                      <a href="#" className="text-sm text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors">
                        {link}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="mt-12 pt-8 border-t border-[var(--border-color)] flex flex-col sm:flex-row items-center justify-between gap-4">
            <p className="text-sm text-[var(--muted-fg)]">
              © 2025 TransitOps. All rights reserved.
            </p>
            <div className="flex gap-4">
              <a href="#" className="text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors text-sm">Twitter</a>
              <a href="#" className="text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors text-sm">LinkedIn</a>
              <a href="#" className="text-[var(--muted-fg)] hover:text-[var(--fg)] transition-colors text-sm">GitHub</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
