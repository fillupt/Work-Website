import { ImageResponse } from 'next/og';

export const dynamic = 'force-static';
export const alt = 'Associate Professor Philip Turnbull - Optometry and Vision Science';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '60px 72px',
          background: '#000000',
          color: '#f4f8f6',
          fontFamily: 'Segoe UI, ui-sans-serif, system-ui, -apple-system, sans-serif',
          borderTop: '8px solid #2ec4a5',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
          <div
            style={{
              width: 12,
              height: 12,
              background: '#2ec4a5',
            }}
          />
          <div
            style={{
              fontSize: 20,
              fontWeight: 700,
              letterSpacing: 3,
              color: '#2ec4a5',
              textTransform: 'uppercase',
            }}
          >
            VIRTUAL EYES LAB · UNIVERSITY OF AUCKLAND
          </div>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: 20, maxWidth: 1020 }}>
          <div
            style={{
              fontSize: 68,
              lineHeight: 1.02,
              fontWeight: 300,
              letterSpacing: -2,
              color: '#f4f8f6',
            }}
          >
            philip turnbull
          </div>
          <div
            style={{
              fontSize: 22,
              fontWeight: 700,
              letterSpacing: 3,
              color: '#8ea49c',
              textTransform: 'uppercase',
            }}
          >
            ASSOCIATE PROFESSOR IN OPTOMETRY · PHD, B OPTOM (HONS)
          </div>
          <div
            style={{
              fontSize: 30,
              lineHeight: 1.32,
              color: '#bac9c4',
              fontWeight: 300,
              marginTop: 6,
            }}
          >
            Studying how vision works—and building the tech, training, and policy to care for it.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            paddingTop: 24,
            borderTop: '1px solid rgba(244, 248, 246, 0.16)',
          }}
        >
          <div style={{ fontSize: 20, color: '#8ea49c' }}>
            Eye tracking · VR · AI · Clinical simulation · Eye-care policy
          </div>
          <div style={{ fontSize: 22, color: '#2ec4a5', fontWeight: 700 }}>
            philipturnbull.com
          </div>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
