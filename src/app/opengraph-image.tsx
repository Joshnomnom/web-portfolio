import { ImageResponse } from 'next/og';
import { profile } from '@/data/site';

export const alt = `${profile.name} — ${profile.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

/** The card shown when the site is shared on social media or in chat apps. */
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
                    padding: 72,
                    background: '#fa9cc6',
                    color: '#151515',
                }}
            >
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, fontSize: 28, letterSpacing: 6, textTransform: 'uppercase', color: '#89023e' }}>
                    <div style={{ width: 20, height: 20, borderRadius: 20, background: '#89023e' }} />
                    {profile.role}
                </div>
                <div style={{ display: 'flex', flexDirection: 'column' }}>
                    <div style={{ fontSize: 150, fontWeight: 700, letterSpacing: -6, lineHeight: 1 }}>{profile.name}</div>
                    <div style={{ marginTop: 28, fontSize: 40, color: 'rgba(21,21,21,0.7)' }}>
                        Create experiences with passion and precision.
                    </div>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 28, color: 'rgba(21,21,21,0.7)' }}>
                    <span>{profile.location}</span>
                    <span>{profile.github.label}</span>
                </div>
            </div>
        ),
        size,
    );
}
