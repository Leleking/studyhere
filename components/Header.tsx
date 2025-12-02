import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Home, ArrowLeft } from "lucide-react";
import { ReactNode } from "react";

interface HeaderProps {
  backLink?: {
    href: string;
    label: string;
  };
  showHomeButton?: boolean;
  action?: ReactNode;
}

export function Header({ backLink, showHomeButton = false, action }: HeaderProps) {
  return (
    <header className="border-b">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2">
          <Image src="/logo.png" alt="StudyHere Logo" width={32} height={32} className="h-8 w-8" />
          <h1 className="text-2xl font-bold">StudyHere</h1>
        </Link>
        
        {action && action}
        
        {backLink && (
          <Link href={backLink.href}>
            <Button variant="outline">
              <ArrowLeft className="h-4 w-4 mr-2" />
              {backLink.label}
            </Button>
          </Link>
        )}
        
        {showHomeButton && (
          <Link href="/">
            <Button variant="outline">
              <Home className="h-4 w-4 mr-2" />
              Home
            </Button>
          </Link>
        )}
      </div>
    </header>
  );
}

