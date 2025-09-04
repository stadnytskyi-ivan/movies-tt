import { Toaster } from 'react-hot-toast'
import './styles/App.css'
import { AppRouters } from './router/AppRouters'


function App() {
    return (
        <>
            <AppRouters />
            <Toaster />
        </>
    )
}

export default App
