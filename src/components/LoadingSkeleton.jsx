/**
 * LoadingSkeleton — fake skeleton screen shown for 1–2 seconds on initial load.
 * Mimics dashboard layout structure.
 */
const SkeletonBox = ({ w = '100%', h = 20, rounded = 8 }) => (
  <div
    className="skeleton"
    style={{ width: w, height: h, borderRadius: rounded }}
  />
);

const LoadingSkeleton = () => (
  <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: 24 }}>
    {/* Stat cards row */}
    <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 16 }}>
      {[1, 2, 3, 4].map((i) => (
        <div key={i} className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
          <SkeletonBox w={80} h={14} />
          <SkeletonBox w="60%" h={32} />
          <SkeletonBox w="40%" h={12} />
        </div>
      ))}
    </div>

    {/* Table skeleton */}
    <div className="glass-card" style={{ padding: 24, display: 'flex', flexDirection: 'column', gap: 12 }}>
      <SkeletonBox w={180} h={22} />
      <SkeletonBox w="100%" h={1} />
      {[1, 2, 3, 4, 5].map((i) => (
        <div key={i} style={{ display: 'flex', gap: 16, alignItems: 'center' }}>
          <SkeletonBox w={24} h={24} rounded={99} />
          <SkeletonBox w="30%" h={14} />
          <SkeletonBox w="15%" h={14} />
          <SkeletonBox w="15%" h={14} />
          <SkeletonBox w={60} h={22} rounded={99} />
        </div>
      ))}
    </div>
  </div>
);

export default LoadingSkeleton;
