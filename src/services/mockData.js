export const walletSummary = {
  balance: 12850.5,
  totalInvestment: 42850.25,
  totalReturns: 7480.4,
  todaysEarnings: 128.5,
}

export const notifications = [
  { id: 1, title: 'Portfolio snapshot ready', description: 'Review today’s investment performance.', category: 'info', timestamp: '2 hours ago' },
  { id: 2, title: 'New withdrawal request', description: 'Your withdrawal request is processing.', category: 'success', timestamp: '5 hours ago' },
  { id: 3, title: 'Payment method update', description: 'Add a new UPI ID to speed up wallet recharge.', category: 'warning', timestamp: '1 day ago' },
]

export const investments = [
  { id: 1, name: 'Silver Plan', amount: 2500, returns: 350, status: 'active' },
  { id: 2, name: 'Gold Plan', amount: 5000, returns: 900, status: 'pending' },
  { id: 3, name: 'Growth Plan', amount: 1800, returns: 220, status: 'active' },
]

export const recentTransactions = [
  { id: 'TXN-001', type: 'Recharge', amount: 1500, status: 'Completed', date: 'Today' },
  { id: 'TXN-002', type: 'Withdrawal', amount: 500, status: 'Pending', date: 'Yesterday' },
  { id: 'TXN-003', type: 'Investment', amount: 3000, status: 'Completed', date: '2 days ago' },
]
