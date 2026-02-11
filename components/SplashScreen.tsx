import React, { useEffect, useState } from 'react';

export const SplashScreen: React.FC = () => {
    const [isVisible, setIsVisible] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            setIsVisible(false);
        }, 3500); // 3.5 seconds
        return () => clearTimeout(timer);
    }, []);

    if (!isVisible) return null;

    return (
        <div style={{
            position: 'fixed',
            inset: 0,
            zIndex: 9999,
            backgroundColor: '#0f172a', // slate-900
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            color: 'white',
            fontFamily: 'Poppins, sans-serif',
            overflow: 'hidden'
        }}>
            <div style={{
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                animation: 'fadeInSplash 1s ease-out forwards'
            }}>
                <div style={{ width: '12rem', height: '12rem', marginBottom: '2rem', position: 'relative' }}>
                    <img
                        src="logo.png"
                        alt="Idle Shards Logo"
                        style={{
                            width: '100%',
                            height: '100%',
                            objectFit: 'contain',
                            animation: 'floatSplash 3s ease-in-out infinite'
                        }}
                        onError={(e) => {
                            (e.target as HTMLImageElement).src = 'https://via.placeholder.com/200?text=IDLE+SHARDS';
                        }}
                    />
                </div>

                <div style={{ textAlign: 'center' }}>
                    <h1 style={{
                        fontSize: '2.5rem',
                        fontWeight: 900,
                        letterSpacing: '0.2em',
                        textTransform: 'uppercase',
                        margin: 0
                    }}>
                        IDLE SHARDS
                    </h1>
                    <p style={{
                        color: '#a78bfa', // violet-400
                        fontWeight: 'bold',
                        letterSpacing: '0.2em',
                        fontSize: '0.875rem',
                        opacity: 0.8,
                        textTransform: 'uppercase',
                        marginTop: '0.5rem'
                    }}>
                        made by Filippo Pistaffa
                    </p>
                </div>
            </div>

            <style>{`
                @keyframes floatSplash {
                    0%, 100% { transform: translateY(0px) scale(1); }
                    50% { transform: translateY(-10px) scale(1.05); }
                }
                @keyframes fadeInSplash {
                    from { opacity: 0; transform: scale(0.9); }
                    to { opacity: 1; transform: scale(1); }
                }
            `}</style>
        </div>
    );
};
