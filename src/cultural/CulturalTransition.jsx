import './cultural-transition.css';

export function Record({ number = '01' }) {
  return (
    <div className="lp-disc" aria-hidden="true">
      <div className="lp-label">
        <b lang="te">పాట</b>
        <i />
        <span>VJIT • {number}</span>
      </div>
    </div>
  );
}

export default function CulturalTransition() {
  return (
    <div className="lp-transition" aria-hidden="true">
      <Record />
    </div>
  );
}
