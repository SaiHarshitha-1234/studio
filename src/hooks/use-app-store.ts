
import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware'

export type Transaction = {
    id: string;
    description: string;
    category: string;
    group: string;
    amount: number;
    date: string;
}

export type GroupMember = {
    id: string; // email
    name: string;
}

export type Group = {
    name: string;
    description: string;
    members: GroupMember[];
    expenses: number;
    image: string;
    'data-ai-hint': string;
    code: string;
}

export type Notification = {
    id: string;
    message: string;
    read: boolean;
}

export type Debt = {
    id: string;
    from: GroupMember;
    to: GroupMember;
    amount: number;
    groupName: string;
}

export type User = {
    name: string;
    email: string;
    passwordHash: string; // In a real app, never store plain text passwords
}

type SplitExpensePayload = {
  description: string;
  totalAmount: number;
  paidBy: string; // memberId
  splitType: 'equally' | 'custom';
  customAmounts: Record<string, number>; // memberId -> amount
}

type AppState = {
    isAuthenticated: boolean;
    user: User | null;
    transactions: Transaction[];
    groups: Group[];
    notifications: Notification[];
    debts: Debt[];
    register: (name: string, email: string, pass: string) => { success: boolean, message: string };
    login: (email: string, pass: string) => boolean;
    logout: () => void;
    addTransaction: (transaction: Transaction) => void;
    createGroup: (group: Group) => void;
    addNotification: (notification: Notification) => void;
    markAllAsRead: () => void;
    settleDebt: (debtId: string) => void;
    splitExpense: (groupName: string, payload: SplitExpensePayload) => void;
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
    { name: "Trip to Bali", description: "Planning our annual vacation!", members: [{id: 'user@example.com', name: 'You'}, {id: 'jane@example.com', name: 'Jane S.'}, {id: 'mike@example.com', name: 'Mike W.'}], expenses: 49936, image: "https://placehold.co/600x400.png", 'data-ai-hint': 'travel beach', code: "BALI2024" },
    { name: "Apartment Bills", description: "Monthly shared expenses for our apartment.", members: [{id: 'user@example.com', name: 'You'}, {id: 'alex@example.com', name: 'Alex J.'}], expenses: 109128, image: "https://placehold.co/600x400.png", 'data-ai-hint': 'apartment city', code: "HOME5RA" },
];

const initialNotifications: Notification[] = [
    { id: '1', message: 'New expense in "Trip to Bali"', read: false },
    { id: '2', message: 'John Doe settled up.', read: true },
    { id: '3', message: 'You were added to "Apartment Bills"', read: false }
]

const initialDebts: Debt[] = [
    { id: 'debt1', from: {id: 'user@example.com', name: 'You'}, to: {id: 'jane@example.com', name: 'Jane S.'}, amount: 3200, groupName: 'Trip to Bali' },
    { id: 'debt2', from: {id: 'user@example.com', name: 'You'}, to: {id: 'alex@example.com', name: 'Alex J.'}, amount: 4220, groupName: 'Apartment Bills' },
    { id: 'debt3', from: {id: 'mike@example.com', name: 'Mike W.'}, to: {id: 'user@example.com', name: 'You'}, amount: 12550, groupName: 'Trip to Bali' },
];


export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      isAuthenticated: false,
      user: null,
      transactions: initialTransactions,
      groups: initialGroups,
      notifications: initialNotifications,
      debts: initialDebts,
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
        const defaultUser = {email: 'user@example.com', passwordHash: 'password123', name: 'Demo User'};
        const userToAuth = user || defaultUser;

        if (userToAuth && userToAuth.email === email && userToAuth.passwordHash === password) {
            set({ isAuthenticated: true, user: { name: userToAuth.name, email: userToAuth.email, passwordHash: userToAuth.passwordHash } });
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
        debts: state.debts.filter(d => d.id !== debtId)
      })),
      splitExpense: (groupName, payload) => {
        const { groups, debts, addTransaction } = get();
        const group = groups.find(g => g.name === groupName);
        if (!group) return;

        // 1. Add new transaction
        addTransaction({
            id: Date.now().toString(),
            description: payload.description,
            amount: -payload.totalAmount,
            category: 'Group Expense', // Or derive it somehow
            group: groupName,
            date: new Date().toISOString().split('T')[0]
        });

        // 2. Update group total expenses
        const updatedGroups = groups.map(g => 
            g.name === groupName 
                ? { ...g, expenses: g.expenses + payload.totalAmount }
                : g
        );

        // 3. Calculate and update debts
        const payer = group.members.find(m => m.id === payload.paidBy);
        if (!payer) return;

        let newDebts: Debt[] = [...debts];
        const membersToSplitWith = group.members.filter(m => m.id !== payload.paidBy);
        
        if (payload.splitType === 'equally') {
            const amountPerPerson = payload.totalAmount / group.members.length;
            membersToSplitWith.forEach(member => {
                const newDebt: Debt = {
                    id: `debt-${Date.now()}-${member.id}`,
                    from: member,
                    to: payer,
                    amount: amountPerPerson,
                    groupName: group.name
                };
                newDebts.push(newDebt);
            });
        } else { // Custom split
            Object.entries(payload.customAmounts).forEach(([memberId, amount]) => {
                if (memberId === payload.paidBy) return; // Don't create debt for the payer
                const member = group.members.find(m => m.id === memberId);
                if (member && amount > 0) {
                     const newDebt: Debt = {
                        id: `debt-${Date.now()}-${member.id}`,
                        from: member,
                        to: payer,
                        amount: amount,
                        groupName: group.name
                    };
                    newDebts.push(newDebt);
                }
            });
        }
        
        // TODO: Consolidate debts (e.g., if A owes B 10 and B owes A 5, A owes B 5)
        
        set({ groups: updatedGroups, debts: newDebts });

      }
    }),
    {
      name: 'budget-zen-storage', 
      storage: createJSONStorage(() => sessionStorage), 
    }
  )
);

    