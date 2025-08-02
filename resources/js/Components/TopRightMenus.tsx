import { Link } from '@inertiajs/react';
import { User } from 'lucide-react';

const TopRightMenus = () => {
    return (
        <>
            {/* Risk-Reward Simulator Button */}
            <a
                href={route('risk-reward-simulator.index')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-light d-flex align-items-center gap-2 px-3 py-2"
                title="Risk-Reward Simulator"
            >
                🧠
                <span className="d-none d-md-inline">Try Simulator!</span>
            </a>

            {/* 💸 Cashout Helper Button */}
            <a
                href={route('cashout.index')}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-outline-warning d-flex align-items-center gap-2 px-3 py-2"
                title="Cashout Helper"
            >
                💸
                <span className="d-none d-md-inline">Cashout Helper</span>
            </a>

            {/* Profile Button */}
            <Link
                href={route('punter-dashboard.index')}
                className="btn btn-outline-info d-flex align-items-center gap-2"
                title="View/Edit Profile"
            >
                <User size={20} strokeWidth={2.5} />
                <span className="d-none d-md-inline">Profile</span>
            </Link>
        </>
    );
};

export default TopRightMenus;
