import { useMemo, useState } from 'react'
import { AppContext } from './AppContextStore.js'
import { investments, notifications, recentTransactions, walletSummary } from '../services/mockData.js'

const AppProvider = ({ children }) => {
  const [user] = useState({
    name: 'Ariana James',
    email: 'ariana.james@investkro.com',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=256&q=80',
  })

  const [appData] = useState({ investments, notifications, recentTransactions, walletSummary })

  const value = useMemo(() => ({ user, appData }), [user, appData])

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}

export default AppProvider
