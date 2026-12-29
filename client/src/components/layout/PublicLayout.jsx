import Navbar from './Navbar';
import Footer from './Footer';

export default function PublicLayout({
  activeSection,
  onSelectSection,
  children,
}) {
  return (
    <div className="flex min-h-screen flex-col bg-background text-primary">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-background"
      >
        Skip to main content
      </a>

      <Navbar
        activeSection={activeSection}
        onSelectSection={onSelectSection}
      />

      <main id="main-content" className="flex-1">
        {children}
      </main>

      <Footer />
    </div>
  );
}
