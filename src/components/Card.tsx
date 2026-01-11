import { FC } from 'react';
import { Play } from 'lucide-react';

interface CardProps {
    title: string;
    description: string;
    imageColor?: string;
}

const Card: FC<CardProps> = ({ title, description, imageColor = '#333' }) => {
    return (
        <div className="card" style={{
            backgroundColor: '#181818',
            padding: 16,
            borderRadius: 8,
            cursor: 'pointer',
            transition: 'background-color 0.3s ease',
            display: 'flex',
            flexDirection: 'column',
            gap: 12,
            position: 'relative',
            minWidth: 0 // Flexbox overflow fix
        }}
            onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#282828'}
            onMouseLeave={(e) => e.currentTarget.style.backgroundColor = '#181818'}
        >
            <div style={{ position: 'relative', width: '100%', paddingTop: '100%', backgroundColor: imageColor, borderRadius: 4, boxShadow: '0 8px 24px rgba(0,0,0,0.5)' }}>
                {/* Play Button Overlay */}
                <div style={{
                    position: 'absolute', bottom: 8, right: 8,
                    backgroundColor: '#1ed760', borderRadius: '50%', padding: 12,
                    boxShadow: '0 8px 8px rgba(0,0,0,0.3)',
                    opacity: 0, // Hidden by default, shown on hover (needs CSS class)
                    display: 'flex', alignItems: 'center', justifyContent: 'center'
                }} className="play-btn">
                    <Play fill="black" size={20} />
                </div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                <span style={{ color: 'white', fontWeight: 700, fontSize: '1rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{title}</span>
                <span style={{ color: '#b3b3b3', fontSize: '0.85rem', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>{description}</span>
            </div>
        </div>
    );
};

export default Card;
