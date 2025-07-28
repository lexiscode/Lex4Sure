import { Link } from '@inertiajs/react';

const TopRightMenus = () => {
    return (
        <>
            <div className="d-flex flex-wrap justify-content-center gap-3 mt-5 pb-5 text-center">
                <Link href={route('safe-mode.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                    🛡️ Safe Mode
                </Link>
                <Link href={route('both-odds-profit.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                    💸 Dual-Profit Mode
                </Link>
                <Link href={route('stop-loss-mode.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                    🧯 Stop-Loss Mode
                </Link>
                <Link href={route('dutch-mode.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                    🎯 Strict Dutch Mode
                </Link>
                <Link href={route('flexible-dutch-mode.index')} className="btn btn-brand px-4 py-2 rounded-pill fw-bold">
                    💪 Flexible Dutch Mode
                </Link>
            </div>
        </>
    );
};

export default TopRightMenus;
