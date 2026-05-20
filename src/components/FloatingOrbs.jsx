/**
 * FloatingOrbs — decorative animated background orbs.
 * Pure CSS animation, no dependencies.
 */
const FloatingOrbs = () => (
  <div aria-hidden="true" className="pointer-events-none">
    {/* Purple orb — top left */}
    <div
      className="orb"
      style={{
        width: 400,
        height: 400,
        background: 'radial-gradient(circle, rgba(124,58,237,0.35) 0%, transparent 70%)',
        top: '-10%',
        left: '-10%',
        animationDelay: '0s',
        animationDuration: '10s',
      }}
    />
    {/* Blue orb — bottom right */}
    <div
      className="orb"
      style={{
        width: 350,
        height: 350,
        background: 'radial-gradient(circle, rgba(37,99,235,0.28) 0%, transparent 70%)',
        bottom: '-8%',
        right: '-8%',
        animationDelay: '3s',
        animationDuration: '12s',
      }}
    />
    {/* Cyan orb — center */}
    <div
      className="orb"
      style={{
        width: 250,
        height: 250,
        background: 'radial-gradient(circle, rgba(6,182,212,0.18) 0%, transparent 70%)',
        top: '40%',
        left: '55%',
        animationDelay: '6s',
        animationDuration: '9s',
      }}
    />
  </div>
);

export default FloatingOrbs;
