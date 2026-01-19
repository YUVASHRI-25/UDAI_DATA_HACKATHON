import React from 'react';
import { Bell, User, Search } from 'lucide-react';

const Header = () => {
    return (
        <header style={{
            height: '64px',
            backgroundColor: 'white',
            borderBottom: '1px solid #e0e0e0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '0 32px',
            position: 'sticky',
            top: 0,
            zIndex: 100,
            boxShadow: '0 2px 4px rgba(0,0,0,0.02)'
        }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '24px' }}>
                <div style={{ position: 'relative' }}>
                    <Search size={18} color="#9ca3af" style={{ position: 'absolute', left: '12px', top: '50%', transform: 'translateY(-50%)' }} />
                    <input
                        type="text"
                        placeholder="Search districts, states..."
                        style={{
                            padding: '8px 12px 8px 40px',
                            borderRadius: '8px',
                            border: '1px solid #e5e7eb',
                            fontSize: '0.9rem',
                            width: '300px',
                            outline: 'none',
                            backgroundColor: '#f9fafb'
                        }}
                    />
                </div>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
                <button style={{ background: 'none', border: 'none', cursor: 'pointer', position: 'relative' }}>
                    <Bell size={20} color="#4b5563" />
                    <span style={{
                        position: 'absolute',
                        top: '-2px',
                        right: '-2px',
                        backgroundColor: '#d32f2f',
                        width: '8px',
                        height: '8px',
                        borderRadius: '50%',
                        border: '2px solid white'
                    }}></span>
                </button>

                <div style={{ height: '24px', width: '1px', backgroundColor: '#e5e7eb' }}></div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', cursor: 'pointer' }}>
                    <div style={{ textAlign: 'right' }}>
                        <p style={{ margin: 0, fontSize: '0.85rem', fontWeight: '700', color: '#000000' }}>Planning Officer</p>
                        <p style={{ margin: 0, fontSize: '0.75rem', color: '#000000', fontWeight: '600' }}>UIDAI HQ</p>
                    </div>
                    <div style={{
                        width: '36px',
                        height: '36px',
                        borderRadius: '50%',
                        backgroundColor: '#f3f4f6',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center'
                    }}>
                        <User size={20} color="#4b5563" />
                    </div>
                </div>
            </div>
        </header>
    );
};

export default Header;
