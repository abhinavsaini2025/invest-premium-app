import AppProvider from './context/AppContext.jsx'
import AppRouter from './routes/AppRouter.jsx'

const App = () => {
  return (
    <AppProvider>
      <AppRouter />
    </AppProvider>
  )
}

export default App
