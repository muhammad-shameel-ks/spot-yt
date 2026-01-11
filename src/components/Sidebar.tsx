import { FC } from 'react';
import { Home, Search, Library, Plus, ArrowRight } from 'lucide-react';

const Sidebar: FC = () => {
    const playlists = [
        "Liked Songs", "Discover Weekly", "Release Radar", "On Repeat", "Daily Mix 1", "Daily Mix 2", "Daily Mix 3", "Chill Vibes", "Focus Flow", "Top Hits 2024"
    ];

    return (
        <div style={{ flex: '0 0 280px', backgroundColor: '#000', borderRadius: 8, marginRight: 8, display: 'flex', flexDirection: 'column', color: '#b3b3b3', fontWeight: 500 }}>
            {/* Navigation */}
            <div style={{ backgroundColor: '#121212', borderRadius: 8, padding: '20px 24px', marginBottom: 8 }}>
                <div style={{ display: 'flex', alignItems: 'center', marginBottom: 20, color: 'white', gap: 12, cursor: 'pointer' }}>
                    <Home size={24} /> <span>Home</span>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', color: '#b3b3b3', gap: 12, cursor: 'pointer', transition: 'color 0.2s' }}>
                    <Search size={24} /> <span>Search</span>
                </div>
            </div>

            {/* Library */}
            <div style={{ backgroundColor: '#121212', borderRadius: 8, flex: 1, padding: '16px 8px', display: 'flex', flexDirection: 'column' }}>
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '8px 16px', marginBottom: 16 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 12, color: '#b3b3b3', cursor: 'pointer', transition: 'color 0.2s' }}>
                        <Library size={24} /> <span>Your Library</span>
                    </div>
                    <div style={{ display: 'flex', gap: 16 }}>
                        <Plus size={20} style={{ cursor: 'pointer' }} />
                        <ArrowRight size={20} style={{ cursor: 'pointer' }} />
                    </div>
                </div>

                {/* Tags / Filters */}
                <div style={{ padding: '0 16px', marginBottom: 16, display: 'flex', gap: 8 }}>
                    <span style={{ backgroundColor: '#232323', padding: '6px 12px', borderRadius: 16, fontSize: '0.8rem', color: 'white', cursor: 'pointer' }}>Playlists</span>
                    <span style={{ backgroundColor: '#232323', padding: '6px 12px', borderRadius: 16, fontSize: '0.8rem', color: 'white', cursor: 'pointer' }}>Artists</span>
                </div>

                {/* Playlist List */}
                <div style={{ overflowY: 'auto', flex: 1, padding: '0 8px' }}>
                    {playlists.map(pl => (
                        <div key={pl} style={{ padding: '8px 8px', display: 'flex', alignItems: 'center', gap: 12, cursor: 'pointer', borderRadius: 4 }}>
                            <div style={{ width: 48, height: 48, backgroundColor: '#333', borderRadius: 4, flexShrink: 0 }}></div>
                            <div style={{ display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
                                <span style={{ color: 'white', fontSize: '0.95rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{pl}</span>
                                <span style={{ fontSize: '0.8rem' }}>Playlist • You</span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default Sidebar;
