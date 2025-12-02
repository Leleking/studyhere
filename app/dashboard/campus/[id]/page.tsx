"use client";

import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookOpen, Building2, ArrowRight } from "lucide-react";
import { campuses } from "@/lib/data";

export default function CampusPage() {
  const params = useParams();
  const campusId = params.id as string;

  const campus = campuses.find((c) => c.id === campusId);

  if (!campus) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header backLink={{ href: "/dashboard", label: "Dashboard" }} />

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-8">
          <Card className="py-16">
            <CardContent className="text-center">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Campus Not Found</h3>
              <p className="text-muted-foreground mb-4">
                The campus you're looking for doesn't exist.
              </p>
              <Link href="/dashboard">
                <Button>Back to Dashboard</Button>
              </Link>
            </CardContent>
          </Card>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col">
      <Header backLink={{ href: "/dashboard", label: "Back to Campuses" }} />

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Campus Header */}
        <Card className="mb-8">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-3 gap-0">
              <div className="relative h-64 md:h-auto md:col-span-1">
                <Image
                  src={campus.image}
                  alt={campus.name}
                  fill
                  className="object-cover rounded-l-lg"
                />
              </div>
              <div className="md:col-span-2 p-6 flex flex-col justify-center">
                <h2 className="text-4xl font-bold mb-2">{campus.name}</h2>
                <p className="text-lg text-muted-foreground mb-4">
                  {campus.description}
                </p>
                <div className="flex items-center gap-2 text-muted-foreground">
                  <Building2 className="h-5 w-5" />
                  <span className="font-medium">
                    {campus.buildings.length} Buildings Available
                  </span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="mb-6">
          <h3 className="text-2xl font-bold mb-2">Select a Building</h3>
          <p className="text-muted-foreground">
            Choose a building to view available study rooms.
          </p>
        </div>

        {/* Buildings Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {campus.buildings.map((building) => (
            <Link
              key={building.id}
              href={`/dashboard/campus/${campusId}/building/${building.id}`}
            >
              <Card className="overflow-hidden hover:shadow-lg transition-shadow cursor-pointer h-full">
                <div className="relative h-48 w-full">
                  <Image
                    src={building.image}
                    alt={building.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    <span>{building.name}</span>
                    <ArrowRight className="h-5 w-5 text-muted-foreground" />
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-sm">
                      <div className="w-3 h-3 rounded-full bg-green-500"></div>
                      <span>
                        {building.rooms.filter((r) => r.available).length} Available
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <div className="w-3 h-3 rounded-full bg-gray-300"></div>
                      <span>{building.rooms.length} Total Rooms</span>
                    </div>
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

