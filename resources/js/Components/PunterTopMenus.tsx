import { Link } from '@inertiajs/react';
import { User } from 'lucide-react';

const PunterTopMenus = () => {
    return (
        <>
            {/* Risk-Reward Simulator Button */}
            <a
                href={route('both-odds-profit.index')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light d-flex align-items-center gap-2 px-3 py-2"
                title="Risk-Reward Simulator"
            >
                🧠
                <span className="d-none d-md-inline">Bet Modes!</span>
            </a>

            {/* Profile Button */}
            <Link
                href={route('user-dashboard.index')}
                className="btn btn-outline-info d-flex align-items-center gap-2"
                title="View/Edit Profile"
            >
                <User size={20} strokeWidth={2.5} />
                <span className="d-none d-md-inline">Profile</span>
            </Link>
        </>
    );
};

export default PunterTopMenus;
