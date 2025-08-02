
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware'

type Transaction = {
    id: string;
    description: string;
    category: string;
    group: string;
    amount: number;
    date: string;
}

type Group = {
    name: string;
    description: string;
    members: number;
    expenses: number;
    image: string;
    'data-ai-hint': string;
    code: string;
}

type Notification = {
    id: string;
    message: string;
    read: boolean;
}

type Debt = {
    id: string;
    person: string;
    amount: number;
    group: string;
}

type User = {
    name: string;
    email: string;
    passwordHash: string; // In a real app, never store plain text passwords
}

type AppState = {
    isAuthenticated: boolean;
    user: User | null;
    transactions: Transaction[];
    groups: Group[];
    notifications: Notification[];
    debtsOwedByYou: Debt[];
    debtsOwedToYou: Debt[];
    register: (name: string, email: string, pass: string) => { success: boolean, message: string };
    login: (email: string, pass: string) => boolean;
    logout: () => void;
    addTransaction: (transaction: Transaction) => void;
    createGroup: (group: Group) => void;
    addNotification: (notification: Notification) => void;
    markAllAsRead: () => void;
    settleDebt: (debtId: string) => void;
}

const initialTransactions: Transaction[] = [
    { id: '1', description: "Grocery Shopping", category: "Groceries", group: "Apartment Bills", amount: -6048.0, date: "2024-05-27" },
    { id: '2', description: "Monthly Rent", category: "Rent", group: "Apartment Bills", amount: -96000.0, date: "2024-05-25" },
    { id: '3', description: "Dinner with friends", category: "Dining", group: "Trip to Bali", amount: -4336.0, date: "2024-05-24" },
    { id: '4', description: "Movie Tickets", category: "Entertainment", group: "Personal", amount: -2560.0, date: "2024-05-23" },
    { id: '5', description: "Gas Bill", category: "Utilities", group: "Apartment Bills", amount: -7080.0, date: "2024-05-22" },
    { id: '6', description: "Flight Tickets", category: "Travel", group: "Trip to Bali", amount: -36000.0, date: "2024-05-20" },
    { id: '7', description: "Coffee", category: "Dining", group: "Personal", amount: -360.0, date: "2024-05-19" },
    { id: '8', description: "New Backpack", category: "Shopping", group: "Trip to Bali", amount: -9600.0, date: "2024-05-18" },
];

const initialGroups: Group[] = [
    { name: "Trip to Bali", description: "Planning our annual vacation!", members: 5, expenses: 196060, image: "https://placehold.co/600x400.png", 'data-ai-hint': 'travel beach', code: "BALI2024" },
    { name: "Apartment Bills", description: "Monthly shared expenses for our apartment.", members: 3, expenses: 151120, image: "https://placehold.co/600x400.png", 'data-ai-hint': 'apartment city', code: "HOME5RA" },
    { name: "Project Phoenix", description: "Collaboration for the new company project.", members: 8, expenses: 62440, image: "https://placehold.co/600x400.png", 'data-ai-hint': 'office teamwork', code: "PHNXDEV" },
    { name: "Weekend Getaway", description: "A short trip to the mountains.", members: 4, expenses: 44800, image: "https://placehold.co/600x400.png", 'data-ai-hint': 'mountains cabin', code: "WKND24" },
]

const initialNotifications: Notification[] = [
    { id: '1', message: 'New expense in "Trip to Bali"', read: false },
    { id: '2', message: 'John Doe settled up.', read: true },
    { id: '3', message: 'You were added to "Apartment Bills"', read: false }
]

const initialDebtsOwedByYou: Debt[] = [
    { id: 'debt1', person: 'Jane Smith', amount: 3200, group: 'Trip to Bali' },
    { id: 'debt2', person: 'Alex Johnson', amount: 4220, group: 'Apartment Bills' },
];

const initialDebtsOwedToYou: Debt[] = [
    { id: 'debt3', person: 'Mike Williams', amount: 12550, group: 'Trip to Bali' },
    { id: 'debt4', person: 'Sarah Brown', amount: 7000, group: 'Project Phoenix' },
];


export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      transactions: initialTransactions,
      groups: initialGroups,
      notifications: initialNotifications,
      debtsOwedByYou: initialDebtsOwedByYou,
      debtsOwedToYou: initialDebtsOwedToYou,
      register: (name, email, password) => {
        const { user } = get();
        if (user && user.email === email) {
            return { success: false, message: 'User with this email already exists.' };
        }
        // In a real app, you would hash the password.
        const newUser = { name, email, passwordHash: password };
        set({ user: newUser });
        return { success: true, message: 'Registration successful!' };
      },
      login: (email, password) => {
        const { user } = get();
        if (user && user.email === email && user.passwordHash === password) {
            set({ isAuthenticated: true });
            return true;
        }
        return false;
      },
      logout: () => set({ isAuthenticated: false }),
      addTransaction: (transaction) => set((state) => ({ transactions: [transaction, ...state.transactions] })),
      createGroup: (group) => set((state) => ({ groups: [group, ...state.groups] })),
      addNotification: (notification) => set((state) => ({ notifications: [notification, ...state.notifications] })),
      markAllAsRead: () => set((state) => ({
          notifications: state.notifications.map(n => ({...n, read: true}))
      })),
      settleDebt: (debtId) => set((state) => ({
        debtsOwedByYou: state.debtsOwedByYou.filter(d => d.id !== debtId)
      })),
    }),
    {
      name: 'budget-zen-storage', 
      storage: createJSONStorage(() => sessionStorage), 
    }
  )
);
