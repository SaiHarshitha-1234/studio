'use client'
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { PlusCircle, UserPlus, Copy } from "lucide-react";
import Image from "next/image";

const groups = [
    { name: "Trip to Bali", description: "Planning our annual vacation!", members: 5, expenses: "$2,450.75", image: "https://placehold.co/600x400.png", 'data-ai-hint': 'travel beach', code: "BALI2024" },
    { name: "Apartment Bills", description: "Monthly shared expenses for our apartment.", members: 3, expenses: "$1,890.00", image: "https://placehold.co/600x400.png", 'data-ai-hint': 'apartment city', code: "HOME5RA" },
    { name: "Project Phoenix", description: "Collaboration for the new company project.", members: 8, expenses: "$780.50", image: "https://placehold.co/600x400.png", 'data-ai-hint': 'office teamwork', code: "PHNXDEV" },
    { name: "Weekend Getaway", description: "A short trip to the mountains.", members: 4, expenses: "$560.00", image: "https://placehold.co/600x400.png", 'data-ai-hint': 'mountains cabin', code: "WKND24" },
]

export default function GroupsPage() {
    return (
        <div className="flex flex-col gap-6">
            <div className="flex items-center justify-between">
                <div>
                    <h1 className="text-3xl font-bold font-headline">Groups</h1>
                    <p className="text-muted-foreground">Manage your shared expense groups.</p>
                </div>
                <div className="flex gap-2">
                    <JoinGroupDialog />
                    <CreateGroupDialog />
                </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map(group => (
                    <GroupCard key={group.name} {...group} />
                ))}
            </div>
        </div>
    )
}

function GroupCard(props: typeof groups[0]) {
    return (
        <Card className="overflow-hidden flex flex-col">
            <CardHeader className="p-0">
                <Image src={props.image} alt={props.name} width={600} height={400} className="object-cover h-40 w-full" data-ai-hint={props['data-ai-hint']} />
                <div className="p-6 pb-2">
                    <CardTitle className="font-headline">{props.name}</CardTitle>
                    <CardDescription className="pt-2 h-10">{props.description}</CardDescription>
                </div>
            </CardHeader>
            <CardContent className="flex-grow p-6 pt-2">
                <div className="flex justify-between text-sm text-muted-foreground">
                    <span>Members: <strong>{props.members}</strong></span>
                    <span>Expenses: <strong>{props.expenses}</strong></span>
                </div>
                <div className="mt-4">
                    <Label htmlFor={`invite-code-${props.name}`} className="text-xs">Invite Code</Label>
                    <div className="flex items-center gap-2">
                        <Input id={`invite-code-${props.name}`} readOnly value={props.code} className="h-8"/>
                        <Button size="icon" variant="outline" className="h-8 w-8">
                            <Copy className="h-4 w-4" />
                        </Button>
                    </div>
                </div>
            </CardContent>
            <CardFooter className="bg-muted/50 p-4">
                <Button className="w-full">View Details & Split</Button>
            </CardFooter>
        </Card>
    );
}

function CreateGroupDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4" /> Create Group
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create a New Group</DialogTitle>
                    <DialogDescription>Give your group a name and description to get started.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                    <div className="space-y-2">
                        <Label htmlFor="group-name">Group Name</Label>
                        <Input id="group-name" placeholder="e.g., Road Trip Crew" />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="group-description">Description</Label>
                        <Textarea id="group-description" placeholder="A short description of your group." />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit">Create Group</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}

function JoinGroupDialog() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="outline">
                    <UserPlus className="mr-2 h-4 w-4" /> Join Group
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Join an Existing Group</DialogTitle>
                    <DialogDescription>Enter the invite code to join a group.</DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-2">
                    <div className="space-y-2">
                        <Label htmlFor="invite-code">Invite Code</Label>
                        <Input id="invite-code" placeholder="Enter code..." />
                    </div>
                </div>
                <DialogFooter>
                    <Button type="submit">Join Group</Button>
                </DialogFooter>
            </DialogContent>
        </Dialog>
    )
}
