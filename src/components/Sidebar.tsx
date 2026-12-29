
import { useLocation } from 'preact-iso';

export default function Sidebar() {
    const { path } = useLocation();

    const links = [
        { name: 'Home', href: '/' },
        { name: 'My Collection', href: '/collection' },
        { name: 'Add Specimen', href: '/specimens/new' },
        { name: 'Profile', href: '/profile' }
    ];

    return (
        <aside className="sidebar">
            <h2 className="sidebar-brand">Lithic</h2>

            <nav className="sidebar-nav">
                {links.map(link => (
                    <a
                        key={link.href}
                        href={link.href}
                        className={path === link.href ? 'active' : ''}
                    >
                        {link.name}
                    </a>
                ))}
            </nav>
        </aside>
    );
}