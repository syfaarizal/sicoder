import LandingNavbar from '../landing/LandingNavbar';

/** Kerangka layar modul: latar grid gelap + navbar pill + area konten. */
export default function ModuleShell({
  children,
  wrap = 'mx-main',
}: {
  children: React.ReactNode;
  wrap?: string;
}) {
  return (
    <div className="mx-shell">
      <LandingNavbar />
      <div className={`mx-wrap ${wrap}`}>{children}</div>
    </div>
  );
}
