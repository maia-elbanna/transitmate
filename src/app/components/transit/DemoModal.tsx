interface DemoModalProps {
  message: string;
  onClose: () => void;
  primaryColor?: string;
  bgColor?: string;
  textColor?: string;
}

export function DemoModal({ message, onClose, primaryColor = '#1565C0', bgColor = '#FFFFFF', textColor = '#212121' }: DemoModalProps) {
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 9999,
        padding: '24px',
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: bgColor,
          borderRadius: '20px',
          padding: '32px 28px',
          maxWidth: '340px',
          width: '100%',
          textAlign: 'center',
          boxShadow: '0 20px 60px rgba(0,0,0,0.4)',
          border: `2px solid ${primaryColor}`,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ fontSize: '48px', marginBottom: '16px' }}>ℹ️</div>
        <p style={{ fontSize: '13px', fontWeight: 700, letterSpacing: '0.08em', color: primaryColor, marginBottom: '10px', textTransform: 'uppercase' }}>
          Demo Output
        </p>
        <p style={{ fontSize: '16px', color: textColor, lineHeight: 1.6, marginBottom: '24px' }}>
          {message}
        </p>
        <button
          onClick={onClose}
          style={{
            background: primaryColor,
            color: '#FFFFFF',
            border: 'none',
            borderRadius: '12px',
            padding: '14px 40px',
            fontSize: '16px',
            fontWeight: 700,
            cursor: 'pointer',
            width: '100%',
          }}
        >
          OK, Got It
        </button>
      </div>
    </div>
  );
}
