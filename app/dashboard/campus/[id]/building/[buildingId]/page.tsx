"use client";

import { useState, useMemo } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookOpen, Building2, Users, Check, X, Search, Filter } from "lucide-react";
import { campuses, type Room } from "@/lib/data";
import { BookingModal } from "@/components/BookingModal";

export default function BuildingPage() {
  const params = useParams();
  const campusId = params.id as string;
  const buildingId = params.buildingId as string;

  const campus = campuses.find((c) => c.id === campusId);
  const building = campus?.buildings.find((b) => b.id === buildingId);

  const [searchQuery, setSearchQuery] = useState("");
  const [capacityFilter, setCapacityFilter] = useState("all");
  const [availabilityFilter, setAvailabilityFilter] = useState("all");
  const [selectedRoom, setSelectedRoom] = useState<Room | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Filter and search rooms
  const filteredRooms = useMemo(() => {
    if (!building) return [];

    return building.rooms.filter((room) => {
      // Search filter
      const matchesSearch = room.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        room.features.some(f => f.toLowerCase().includes(searchQuery.toLowerCase()));

      // Capacity filter
      const matchesCapacity = capacityFilter === "all" ||
        (capacityFilter === "small" && room.capacity <= 4) ||
        (capacityFilter === "medium" && room.capacity > 4 && room.capacity <= 8) ||
        (capacityFilter === "large" && room.capacity > 8);

      // Availability filter
      const matchesAvailability = availabilityFilter === "all" ||
        (availabilityFilter === "available" && room.available) ||
        (availabilityFilter === "unavailable" && !room.available);

      return matchesSearch && matchesCapacity && matchesAvailability;
    });
  }, [building, searchQuery, capacityFilter, availabilityFilter]);

  const handleBookRoom = (room: Room) => {
    setSelectedRoom(room);
    setIsModalOpen(true);
  };

  if (!campus || !building) {
    return (
      <div className="min-h-screen flex flex-col">
        <Header backLink={{ href: "/dashboard", label: "Dashboard" }} />

        {/* Main Content */}
        <main className="flex-1 container mx-auto px-4 py-8">
          <Card className="py-16">
            <CardContent className="text-center">
              <BookOpen className="h-16 w-16 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-2">Building Not Found</h3>
              <p className="text-muted-foreground mb-4">
                The building you're looking for doesn't exist.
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
      <Header backLink={{ href: `/dashboard/campus/${campusId}`, label: `Back to ${campus.name}` }} />

      {/* Main Content */}
      <main className="flex-1 container mx-auto px-4 py-8">
        {/* Building Header with Image */}
        <Card className="mb-6">
          <CardContent className="p-0">
            <div className="grid md:grid-cols-3 gap-0">
              <div className="relative h-48 md:h-auto md:col-span-1">
                <Image
                  src={building.image}
                  alt={building.name}
                  fill
                  className="object-cover rounded-l-lg"
                />
              </div>
              <div className="md:col-span-2 p-6 flex flex-col justify-center">
                <div className="flex items-center gap-2 mb-2">
                  <Building2 className="h-6 w-6 text-primary" />
                  <h3 className="text-3xl font-bold">{building.name}</h3>
                </div>
                <p className="text-muted-foreground mb-4">
                  Browse available study rooms and book your preferred space
                </p>
                <div className="flex items-center gap-6 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-green-500"></div>
                    <span className="font-medium">Available</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full bg-red-500"></div>
                    <span className="font-medium">Unavailable</span>
                  </div>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Search and Filter Section */}
        <Card className="mb-6">
          <CardContent className="p-6">
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex-1">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                  <Input
                    placeholder="Search by room name or features..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10"
                  />
                </div>
              </div>

              <div className="flex gap-2">
                <Select value={capacityFilter} onValueChange={setCapacityFilter}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Capacity" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Capacities</SelectItem>
                    <SelectItem value="small">Small (1-4)</SelectItem>
                    <SelectItem value="medium">Medium (5-8)</SelectItem>
                    <SelectItem value="large">Large (9+)</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={availabilityFilter} onValueChange={setAvailabilityFilter}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Availability" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Rooms</SelectItem>
                    <SelectItem value="available">Available Only</SelectItem>
                    <SelectItem value="unavailable">Unavailable Only</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {/* Results count */}
            <div className="mt-4 text-sm text-muted-foreground">
              Showing {filteredRooms.length} of {building.rooms.length} rooms
            </div>
          </CardContent>
        </Card>

        {/* Rooms Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredRooms.map((room) => (
            <Card
              key={room.id}
              className={
                room.available
                  ? "border-green-200 hover:border-green-400 transition-colors overflow-hidden"
                  : "border-red-200 opacity-75 overflow-hidden"
              }
            >
              <div className="relative h-48 w-full">
                <Image
                  src={room.image}
                  alt={room.name}
                  fill
                  className="object-cover"
                />
                <div className="absolute top-2 right-2">
                  {room.available ? (
                    <div className="bg-green-500 text-white rounded-full p-1">
                      <Check className="h-5 w-5" />
                    </div>
                  ) : (
                    <div className="bg-red-500 text-white rounded-full p-1">
                      <X className="h-5 w-5" />
                    </div>
                  )}
                </div>
              </div>
              <CardHeader>
                <CardTitle>{room.name}</CardTitle>
                <CardDescription>
                  <div className="flex items-center gap-1">
                    <Users className="h-4 w-4" />
                    <span>Capacity: {room.capacity}</span>
                  </div>
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div>
                    <p className="text-sm font-medium mb-1">Features:</p>
                    <div className="flex flex-wrap gap-1">
                      {room.features.map((feature) => (
                        <span
                          key={feature}
                          className="text-xs bg-secondary px-2 py-1 rounded-md"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </div>
                  <Button
                    className="w-full"
                    disabled={!room.available}
                    variant={room.available ? "default" : "secondary"}
                    onClick={() => room.available && handleBookRoom(room)}
                  >
                    {room.available ? "Book Now" : "Unavailable"}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {/* Summary Stats */}
        <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Total Rooms</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold">
                {building.rooms.length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-green-600">
                Available
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-green-600">
                {building.rooms.filter((r) => r.available).length}
              </p>
            </CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle className="text-lg text-red-600">
                Unavailable
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-3xl font-bold text-red-600">
                {building.rooms.filter((r) => !r.available).length}
              </p>
            </CardContent>
          </Card>
        </div>

        {/* Booking Modal */}
        {selectedRoom && building && (
          <BookingModal
            open={isModalOpen}
            onOpenChange={setIsModalOpen}
            room={selectedRoom}
            building={building}
          />
        )}
      </main>

      <Footer />
    </div>
  );
}

