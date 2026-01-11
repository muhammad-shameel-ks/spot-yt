import { FC } from 'react';
import { ChevronLeft, ChevronRight, Bell, Users } from 'lucide-react';
import Card from './Card';

const MainContent: FC = () => {
    const sections = [
        { title: "Made For You", items: ["Daily Mix 1", "Daily Mix 2", "Daily Mix 3", "Discover Weekly", "Release Radar"] },
        { title: "Recently Played", items: ["Liked Songs", "On Repeat", "Late Night Jazz", "Coding Focus", "Heavy Metal Essentials"] },
        { title: "Jump Back In", items: ["Podcast: Tech News", "Top Hits 2024", "Indie Pop", "Focus Flow", "Deep House"] },
    ];

    return (
        <div style={{ flex: 1, backgroundColor: '#121212', borderRadius: 8, overflowY: 'auto', position: 'relative' }}>

            {/* Top Bar (Sticky) */}
            <div style={{
                position: 'sticky', top: 0, left: 0, right: 0, height: 64,
                backgroundColor: 'rgba(18, 18, 18, 0.7)', backdropFilter: 'blur(20px)', zIndex: 10,
                display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 24px'
            }}>
                <div style={{ display: 'flex', gap: 8 }}>
                    <div style={{ backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: '50%', padding: 4, cursor: 'pointer' }}><ChevronLeft color="white" /></div>
                    <div style={{ backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: '50%', padding: 4, cursor: 'pointer' }}><ChevronRight color="white" /></div>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                    <div style={{ backgroundColor: '#fff', color: '#000', padding: '6px 16px', borderRadius: 24, fontSize: '0.9rem', fontWeight: 700, cursor: 'pointer' }}>Explore Premium</div>
                    <div style={{ backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: '50%', padding: 6, cursor: 'pointer' }}><Bell size={18} color="white" /></div>
                    <div style={{ backgroundColor: 'rgba(0,0,0,0.7)', borderRadius: '50%', padding: 6, cursor: 'pointer' }}><Users size={18} color="white" /></div>
                    <div style={{ width: 32, height: 32, backgroundColor: '#535353', borderRadius: '50%', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                        <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>A</span>
                    </div>
                </div>
            </div>

            {/* Hero / Gradient Background */}
            <div style={{ padding: '0 24px 32px 24px', marginTop: -64, paddingTop: 80, background: 'linear-gradient(180deg, #220022 0%, #121212 40%)' }}>

                {/* Good Morning / Short Cuts */}
                <h1 style={{ color: 'white', fontSize: '2rem', marginBottom: 24 }}>Good afternoon</h1>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(270px, 1fr))', gap: 12, marginBottom: 40 }}>
                    {[1, 2, 3, 4, 5, 6].map(i => (
                        <div key={i} style={{ display: 'flex', alignItems: 'center', backgroundColor: 'rgba(255,255,255,0.1)', borderRadius: 4, overflow: 'hidden', cursor: 'pointer', transition: 'background-color 0.3s' }}
                            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.2)'}
                            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255,255,255,0.1)'}
                        >
                            <div style={{ width: 64, height: 64, backgroundColor: '#333', boxShadow: '5px 0 10px rgba(0,0,0,0.3)' }}></div>
                            <span style={{ padding: 16, fontWeight: 700, color: 'white' }}>Short Cut Playlist {i}</span>
                        </div>
                    ))}
                </div>

                {/* Sections */}
                {sections.map(section => (
                    <div key={section.title} style={{ marginBottom: 40 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'end', marginBottom: 16 }}>
                            <h2 style={{ color: 'white', fontSize: '1.5rem', fontWeight: 700, cursor: 'pointer' }}
                                onMouseEnter={(e) => e.currentTarget.style.textDecoration = 'underline'}
                                onMouseLeave={(e) => e.currentTarget.style.textDecoration = 'none'}
                            >{section.title}</h2>
                            <span style={{ color: '#b3b3b3', fontSize: '0.85rem', fontWeight: 700, cursor: 'pointer' }} className="hover-underline">Show all</span>
                        </div>
                        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(180px, 1fr))', gap: 24 }}>
                            {section.items.map((item, idx) => (
                                <Card key={idx} title={item} description={`Description for ${item} goes here...`} imageColor={`hsl(${Math.random() * 360}, 60%, 40%)`} />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

        </div>
    );
};

export default MainContent;
