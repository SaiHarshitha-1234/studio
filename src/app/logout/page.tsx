
'use client';
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import Link from "next/link";
import { LogIn, Home } from "lucide-react";
import { useAppStore } from "@/hooks/use-app-store";
import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function LogoutPage() {
    const { isAuthenticated, logout } = useAppStore();
    const router = useRouter();

    useEffect(() => {
        // Logout should have been called from the dashboard layout.
        // This page is just a confirmation screen.
        // If the user navigates here directly while logged out, redirect them.
        if (!isAuthenticated) {
            // small delay to allow the store to update
            setTimeout(() => router.push('/login'), 100);
        }
    }, [isAuthenticated, router, logout]);

    return (
        <div className="flex min-h-screen flex-col items-center justify-center bg-background p-4">
            <Card className="w-full max-w-lg text-center shadow-2xl animate-in fade-in-50 duration-500">
                <CardHeader>
                    <div className="mx-auto mb-4 h-16 w-16 flex items-center justify-center rounded-full bg-primary/10">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-10 w-10 text-primary"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                        >
                            <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth="2"
                                d="M14 10h4.764a2 2 0 011.789 2.894l-3.5 7A2 2 0 0115.263 21h-4.017c-.969 0-1.833-.504-2.348-1.316l-5.115-8.184A2 2 0 014.236 9h4.265M18 14l-4-4m0 0l-4 4m4-4v12"
                            />
                        </svg>
                    </div>
                    <CardTitle className="text-3xl font-bold font-headline">You've Been Logged Out</CardTitle>
                    <CardDescription className="text-lg text-muted-foreground pt-2">
                        Thank you for using BudgetSync. See you soon!
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex justify-center gap-4">
                    <Link href="/login">
                        <Button variant="outline">
                            <LogIn className="mr-2 h-4 w-4" /> Log In Again
                        </Button>
                    </Link>
                    <Link href="/">
                        <Button>
                            <Home className="mr-2 h-4 w-4" /> Go to Homepage
                        </Button>
                    </Link>
                </CardContent>
            </Card>
        </div>
    );
}

