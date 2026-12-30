import './styles.css';
export const metadata = { "title": "Relay", "description": "Move work from planning to delivery on a persistent Kanban board.", "openGraph": { "title": "Relay", "description": "Move work from planning to delivery on a persistent Kanban board." } };
export default function Layout({ children }: {
    children: React.ReactNode;
}) { return <html lang="en"><body>{children}</body></html>; }
