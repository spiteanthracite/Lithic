import { LocationProvider, Router, Route } from 'preact-iso';

import AppLayout from './components/AppLayout';

import HomePage from './pages/HomePage';
import CollectionPage from './pages/CollectionPage';
import AddSpecimenPage from './pages/AddSpecimenPage';
import ProfilePage from './pages/ProfilePage';

import './app.css';

export function App() {
    return (
        <LocationProvider>
            <AppLayout>
                <Router>
                    <Route path="/" component={HomePage} />

                    <Route
                        path="/collection"
                        component={CollectionPage}
                    />

                    <Route
                        path="/specimens/new"
                        component={AddSpecimenPage}
                    />

                    <Route
                        path="/profile"
                        component={ProfilePage}
                    />
                </Router>
            </AppLayout>
        </LocationProvider>
    );
}

export default App;