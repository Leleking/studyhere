"use client";

import Link from "next/link";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { MapPin, ArrowRight } from "lucide-react";
import { campuses } from "@/lib/data";
import Image from "next/image";

export default function Dashboard() {

  return (
    <div className="min-h-screen flex flex-col">
      <Header showHomeButton />

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Choose Your Campus</h2>
          <p className="text-muted-foreground">
            Select a campus to explore available buildings and study rooms.
          </p>
        </div>

        {/* Campus Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campuses.map((campus) => (
            <Link key={campus.id} href={`/dashboard/campus/${campus.id}`}>
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                <div className="relative h-48 w-full">
                  <Image
                    src={campus.image}
                    alt={campus.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{campus.name}</span>
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </CardTitle>
                  <CardDescription>{campus.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    <span>{campus.buildings.length} Buildings Available</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      </main>

      <Footer />
    </div>
  );
}


