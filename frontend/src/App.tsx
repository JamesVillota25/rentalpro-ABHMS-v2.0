import { Link, Navigate, Route, Routes, useLocation } from "react-router-dom";

type PortalRole = "Owner" | "Applicant" | "Tenant";

function PublicHome() {
  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" to="/" aria-label="ABHMS home">
          <span className="brand-mark">A</span>
          <span><strong>ABHMS</strong><small>Property Management</small></span>
        </Link>
        <nav aria-label="Main navigation">
          <a href="#portals">Portal access</a>
        </nav>
      </header>

      <section className="hero">
        <p className="eyebrow">APARTMENT & BOARDING HOUSE MANAGEMENT</p>
        <h1>A better way to manage<br />your rental experience.</h1>
        <p className="hero-copy">
          Explore room availability and access the right portal for your
          application, tenancy, or property administration.
        </p>
        <a className="primary-link" href="#portals">Explore portal access</a>
      </section>

      <section className="portal-section" id="portals">
        <div className="section-heading">
          <div><p className="eyebrow">GET STARTED</p><h2>Choose your portal</h2></div>
          <p>Each portal will provide tools and information appropriate to your role.</p>
        </div>
        <div className="portal-grid">
          <PortalCard title="Owner administration" description="Manage rooms, applications, tenants, billing, payments, and property operations." to="/owner" />
          <PortalCard title="Applicant portal" description="A dedicated space for applicants to follow their application and reservation." to="/applicant" />
          <PortalCard title="Tenant portal" description="A dedicated space for active tenants to view account and tenancy information." to="/tenant" />
        </div>
      </section>
      <footer className="footer">ABHMS v2.0 <span>Application foundation · Development environment</span></footer>
    </main>
  );
}

function PortalCard({ title, description, to }: { title: string; description: string; to: string }) {
  return (
    <Link className="portal-card" to={to}>
      <span className="card-arrow" aria-hidden="true">↗</span>
      <h3>{title}</h3>
      <p>{description}</p>
      <span className="card-action">Continue <span aria-hidden="true">→</span></span>
    </Link>
  );
}

function PortalPlaceholder({ role }: { role: PortalRole }) {
  const location = useLocation();
  const descriptions: Record<PortalRole, string> = {
    Owner: "The owner dashboard will be migrated here in controlled stages, preserving its existing workflows and approved design direction.",
    Applicant: "Applicant registration, application status, and reservation workflows will be implemented here after the shared authentication and domain foundations.",
    Tenant: "Tenant account, charges, payment history, documents, and service requests will be implemented here after the shared authentication and domain foundations."
  };

  return (
    <main className="page-shell">
      <header className="topbar">
        <Link className="brand" to="/"><span className="brand-mark">A</span><span><strong>ABHMS</strong><small>Property Management</small></span></Link>
        <Link className="back-link" to="/">Back to public home</Link>
      </header>
      <section className="placeholder-panel">
        <p className="eyebrow">{role.toUpperCase()} PORTAL</p>
        <h1>{role} portal foundation</h1>
        <p>{descriptions[role]}</p>
        <div className="notice">
          <strong>Development placeholder</strong>
          <span>This route is not an active account system. Authentication and role permissions have not been implemented yet.</span>
        </div>
        <p className="route-note">Current route: {location.pathname}</p>
        <Link className="primary-link" to="/">Return to public home</Link>
      </section>
    </main>
  );
}

function NotFound() {
  return <section className="placeholder-panel"><h1>Page not found</h1><Link className="primary-link" to="/">Return home</Link></section>;
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<PublicHome />} />
      <Route path="/owner" element={<PortalPlaceholder role="Owner" />} />
      <Route path="/applicant" element={<PortalPlaceholder role="Applicant" />} />
      <Route path="/tenant" element={<PortalPlaceholder role="Tenant" />} />
      <Route path="/login" element={<Navigate to="/" replace />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}
