import { Link, usePage, useForm } from '@inertiajs/react';
import { User } from 'lucide-react';
import {CustomPageProps} from '@/types/inertia';

const PunterTopMenus = () => {

    const { props } = usePage<CustomPageProps>();
    const isAuthenticated = Boolean(props.auth?.user);

    return (
        <>
            {/* Only accessible for non-authenticated users (guests) */}
            <button className="btn btn-outline-light gap-2 px-3 py-2" data-bs-toggle="modal" data-bs-target="#loginModal">Login</button>
            <button className="btn btn-outline-info gap-2 px-3 py-2" data-bs-toggle="modal" data-bs-target="#registerModal">Register</button>

            {/* Profile & Bet Modes Button (Only for authenticated users) */}
            {isAuthenticated && (
                <>
                <a
                    href={route('both-odds-profit.index')}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-outline-light d-flex align-items-center gap-2 px-3 py-2"
                    title="Risk-Reward Simulator"
                >
                    🧠
                    <span className="d-none d-md-inline">Bet Modes</span>
                </a>
                <Link
                    href={route('dashboard.redirect')}
                    className="btn btn-outline-info d-flex align-items-center gap-2"
                    title="View/Edit Profile"
                >
                    <User size={20} strokeWidth={2.5} />
                    <span className="d-none d-md-inline">Profile</span>
                </Link>
                </>
            )}

        </>
    );
};

export default PunterTopMenus;
