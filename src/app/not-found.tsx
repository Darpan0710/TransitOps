"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Truck, ArrowLeft, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[var(--bg)] px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="text-center max-w-md"
      >
        {/* Animated truck */}
        <motion.div
          animate={{ x: [-20, 20, -20] }}
          transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex h-24 w-24 items-center justify-center rounded-3xl bg-[var(--primary)]/10 mb-8"
        >
          <Truck className="h-12 w-12 text-[var(--primary)]" />
        </motion.div>

        <h1 className="text-6xl font-bold text-[var(--primary)] mb-2" style={{ fontFamily: "var(--font-display)" }}>
          404
        </h1>
        <h2 className="text-2xl font-bold mb-3">Route not found</h2>
        <p className="text-[var(--muted-fg)] mb-8">
          Looks like this route isn&apos;t on our map. Let&apos;s get you back on track.
        </p>

        <div className="flex items-center justify-center gap-3">
          <Link href="/">
            <Button variant="outline" className="gap-2">
              <ArrowLeft className="h-4 w-4" />
              Go Back
            </Button>
          </Link>
          <Link href="/dashboard">
            <Button className="gap-2">
              <Home className="h-4 w-4" />
              Dashboard
            </Button>
          </Link>
        </div>
      </motion.div>
    </div>
  );
}
