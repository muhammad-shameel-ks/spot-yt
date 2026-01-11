import { FC } from 'react';
import { Play, SkipBack, SkipForward, Shuffle, Repeat, Volume2, Heart, Mic2, Layers, MonitorSpeaker, Maximize2 } from 'lucide-react';

const Player: FC = () => {
    return (
        <div style={{ height: 90, backgroundColor: 'black', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 16px', color: '#b3b3b3' }}>

            {/* Now Playing */}
            <div style={{ display: 'flex', alignItems: 'center', width: '30%', gap: 14 }}>
                <div style={{ width: 56, height: 56, backgroundColor: '#333', borderRadius: 4 }}></div>
                <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
                    <span style={{ color: 'white', fontSize: '0.9rem', marginBottom: 2 }}>Current Song Title</span>
                    <span style={{ fontSize: '0.7rem' }}>Artist Name</span>
                </div>
                <Heart size={16} style={{ marginLeft: 12, cursor: 'pointer' }} />
            </div>

            {/* Controls */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', width: '40%' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: 20, marginBottom: 8 }}>
                    <Shuffle size={16} style={{ cursor: 'pointer' }} />
                    <SkipBack size={20} style={{ color: '#d1d1d1', cursor: 'pointer' }} />
                    <div style={{ backgroundColor: 'white', borderRadius: '50%', padding: 8, color: 'black', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
                        <Play size={20} fill="black" />
                    </div>
                    <SkipForward size={20} style={{ color: '#d1d1d1', cursor: 'pointer' }} />
                    <Repeat size={16} style={{ cursor: 'pointer' }} />
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: '100%', fontSize: '0.7rem' }}>
                    <span>0:00</span>
                    <div style={{ flex: 1, height: 4, backgroundColor: '#4d4d4d', borderRadius: 2, position: 'relative' }}>
                        <div style={{ width: '0%', height: '100%', backgroundColor: 'white', borderRadius: 2 }}></div>
                    </div>
                    <span>3:45</span>
                </div>
            </div>

            {/* Volume / Extra */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', width: '30%', gap: 12 }}>
                <Mic2 size={16} style={{ cursor: 'pointer' }} />
                <Layers size={16} style={{ cursor: 'pointer' }} />
                <MonitorSpeaker size={16} style={{ cursor: 'pointer' }} />
                <div style={{ display: 'flex', alignItems: 'center', gap: 8, width: 100 }}>
                    <Volume2 size={16} style={{ cursor: 'pointer' }} />
                    <div style={{ flex: 1, height: 4, backgroundColor: '#4d4d4d', borderRadius: 2 }}>
                        <div style={{ width: '50%', height: '100%', backgroundColor: 'white', borderRadius: 2 }}></div>
                    </div>
                </div>
                <Maximize2 size={16} style={{ cursor: 'pointer' }} />
            </div>

        </div>
    );
};

export default Player;
