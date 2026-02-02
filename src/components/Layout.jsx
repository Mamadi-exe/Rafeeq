import { Outlet } from 'react-router-dom';
import Navigation from './Navigation';
import Header from './Header';

export default function Layout() {
    return (
        <div className="container">
            <Header />
            <main style={{ flex: 1, position: 'relative', overflow: 'hidden' }}>
                <Outlet />
            </main>
            <Navigation />
        </div>
    );
}
