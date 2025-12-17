import type { CSSProperties, ReactNode } from 'react';
import SimpleNavbar from '../components/SimpleNavbar';

interface MainLayoutProps {
  children: ReactNode;
  showBackButton?: boolean;
  navbar?: boolean;
  mainStyle?: CSSProperties;
  containerStyle?: CSSProperties;
}

export default function MainLayout({ children, navbar = false, mainStyle, containerStyle }: MainLayoutProps) {
    return (
        <>
        {navbar && <SimpleNavbar />}
        <main
            className={`min-h-screen ${navbar ? 'pt-16' : ''}`}
            style={mainStyle}
        >
        <div
            className="max-w-2xl mx-auto p-8"
            style={containerStyle}
        >
            {children}
        </div>
        </main>
        </>
  );
}
