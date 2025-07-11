import React, { useEffect, useState } from 'react';
import { CalendarClock } from 'lucide-react';

interface CountdownTimerProps {
    expiryDate: string; // format: 'YYYY-MM-DD'
}

const CountdownTimer = ({ expiryDate }: CountdownTimerProps) => {
    const [daysLeft, setDaysLeft] = useState<number | null>(null);

    useEffect(() => {
        const now = new Date();
        const expiry = new Date(expiryDate);
        const diffTime = expiry.getTime() - now.getTime();
        const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
        setDaysLeft(diffDays > 0 ? diffDays : 0);
    }, [expiryDate]);

    if (daysLeft === null) return null;

    return (
        <div className="position-absolute top-0 start-0 p-4 z-3">
            <div className="d-flex align-items-center gap-2 px-3 py-2 rounded-3 border border-warning-subtle bg-black text-warning small shadow-sm fw-semibold">
                <CalendarClock size={16} />
                <span>{daysLeft} day{daysLeft !== 1 && 's'} left</span>
            </div>
        </div>
    );
};

export default CountdownTimer;
