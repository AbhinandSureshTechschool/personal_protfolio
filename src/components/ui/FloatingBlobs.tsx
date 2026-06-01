export default function FloatingBlobs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0" aria-hidden>
      {/* Top-left blue blob */}
      <div
        className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full opacity-[0.06] blur-[100px] animate-float"
        style={{ background: 'radial-gradient(circle, #4f8ef7 0%, transparent 70%)' }}
      />
      {/* Top-right purple blob */}
      <div
        className="absolute -top-20 -right-40 w-[500px] h-[500px] rounded-full opacity-[0.07] blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #9b6dff 0%, transparent 70%)',
          animation: 'float 8s ease-in-out infinite',
          animationDelay: '2s',
        }}
      />
      {/* Mid-left cyan blob */}
      <div
        className="absolute top-1/2 -left-60 w-[400px] h-[400px] rounded-full opacity-[0.04] blur-[100px]"
        style={{
          background: 'radial-gradient(circle, #22d3ee 0%, transparent 70%)',
          animation: 'float 10s ease-in-out infinite',
          animationDelay: '1s',
        }}
      />
      {/* Bottom-right pink blob */}
      <div
        className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full opacity-[0.05] blur-[120px]"
        style={{
          background: 'radial-gradient(circle, #f472b6 0%, transparent 70%)',
          animation: 'float 9s ease-in-out infinite',
          animationDelay: '3s',
        }}
      />
      {/* Grid overlay */}
      <div
        className="absolute inset-0 opacity-[0.02]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '80px 80px',
        }}
      />
    </div>
  );
}
