import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { BookOpen, MapPin, Users } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col">
      <Header
        action={
          <Link href="/dashboard">
            <Button>Book a Room</Button>
          </Link>
        }
      />

      {/* Hero Section with Video Background */}
      <main className="flex-1 relative flex items-center justify-center overflow-hidden">
        {/* Video Background */}
        {/* Video by cottonbro studio: https://www.pexels.com/video/students-doing-their-research-in-the-library-6334253/ */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="/study.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

        {/* Overlay */}
        <div className="absolute inset-0 bg-black/50 backdrop-blur-sm"></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 py-16 text-center">
          <h2 className="text-5xl md:text-6xl font-bold mb-6 text-white drop-shadow-lg">
            Find Your Perfect Study Space
          </h2>
          <p className="text-xl md:text-2xl text-white/90 mb-8 max-w-2xl mx-auto drop-shadow-md">
            Book study rooms across UMass Lowell campuses. Simple, fast, and designed for students.
          </p>

          <Link href="/dashboard">
            <Button className="text-lg text-white px-8 py-6 shadow-lg hover:shadow-xl transition-shadow">
              Get Started
            </Button>
          </Link>

          {/* Features */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16 max-w-4xl mx-auto">
            <div className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20">
              <MapPin className="h-12 w-12 text-white mb-2" />
              <h3 className="text-lg font-semibold text-white">Multiple Campuses</h3>
              <p className="text-white/80">North, South, and East Campus</p>
            </div>

            <div className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20">
              <Users className="h-12 w-12 text-white mb-2" />
              <h3 className="text-lg font-semibold text-white">Various Sizes</h3>
              <p className="text-white/80">Rooms for 2-12 students</p>
            </div>

            <div className="flex flex-col items-center gap-2 bg-white/10 backdrop-blur-md p-6 rounded-lg border border-white/20">
              <BookOpen className="h-12 w-12 text-white mb-2" />
              <h3 className="text-lg font-semibold text-white">Real-Time Availability</h3>
              <p className="text-white/80">See what's open right now</p>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
