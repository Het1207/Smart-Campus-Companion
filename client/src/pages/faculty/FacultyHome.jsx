import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { AlertTriangle, BookOpen, FileSearch } from 'lucide-react';

const features = [
    { path: 'reports', label: 'Incident Reports', desc: 'View ragging & conflict reports from students', icon: AlertTriangle, color: '#ef4444', bg: 'rgba(239,68,68,0.1)' },
    { path: 'assignments', label: 'Assignment Evaluator', desc: 'Rate submissions with 0.5-star increments & feedback', icon: BookOpen, color: '#6366f1', bg: 'rgba(99,102,241,0.1)' },
    { path: 'plagiarism', label: 'Plagiarism Detector', desc: 'Detect similarity across student submissions', icon: FileSearch, color: '#06b6d4', bg: 'rgba(6,182,212,0.1)' },
];

export default function FacultyHome() {
    const { user } = useAuth();
    const navigate = useNavigate();
    const hour = new Date().getHours();
    const greeting = hour < 12 ? 'Good morning' : hour < 17 ? 'Good afternoon' : 'Good evening';

    return (
        <div style={{ padding: '32px 0', maxWidth: 900, margin: '0 auto' }} className="fade-in">
            <div className="glass" style={{ padding: '32px 36px', marginBottom: 32, background: 'linear-gradient(135deg, rgba(15,52,96,0.5), rgba(83,52,131,0.3))', position: 'relative', overflow: 'hidden' }}>
                <div style={{ position: 'absolute', top: -40, right: -40, width: 200, height: 200, background: 'rgba(83,52,131,0.15)', borderRadius: '50%', filter: 'blur(40px)' }} />
                <h2 style={{ fontSize: 26, fontWeight: 800, marginBottom: 6 }}>
                    {greeting}, <span className="gradient-text">{user?.name?.split(' ')[0]}</span> 🎓
                </h2>
                <p style={{ color: 'var(--text-muted)', fontSize: 15 }}>{user?.college} • {user?.department} • Faculty</p>
            </div>

            <h3 style={{ fontSize: 18, fontWeight: 700, marginBottom: 20 }}>Faculty Tools</h3>
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(260px, 1fr))', gap: 16 }}>
                {features.map(({ path, label, desc, icon: Icon, color, bg }) => (
                    <div key={path} className="glass hover-card" style={{ padding: 28, cursor: 'pointer' }} onClick={() => navigate(`/faculty/${path}`)}>
                        <div style={{ width: 52, height: 52, borderRadius: 14, background: bg, display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 18 }}>
                            <Icon size={24} color={color} />
                        </div>
                        <h4 style={{ fontWeight: 700, marginBottom: 8, fontSize: 16 }}>{label}</h4>
                        <p style={{ color: 'var(--text-muted)', fontSize: 13, lineHeight: 1.6 }}>{desc}</p>
                    </div>
                ))}
            </div>
        </div>
    );
}
