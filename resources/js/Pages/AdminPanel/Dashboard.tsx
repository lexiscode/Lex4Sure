import React, { useEffect } from 'react';
import { Head, usePage } from '@inertiajs/react';
import AdminLayout from '@/Layouts/AdminLayout';
import '../../../css/betCal.css';
import { toast } from 'react-toastify';
import {
    Users,
    DollarSign,
    Target,
    TrendingUp,
    Activity,
    Award,
    Calendar,
    AlertCircle,
    CheckCircle,
    Clock
} from 'lucide-react';

interface AdminDashboardProps {
    admin: {
        id: number;
        name: string;
        email: string;
    };
    stats: {
        totalUsers: number;
        totalPunters: number;
        totalBets: number;
        totalSubscriptions: number;
        totalRevenue: number;
        todayUsers: number;
        todayBets: number;
        todayRevenue: number;
        weeklyUsers: number;
        weeklyBets: number;
        monthlyRevenue: number;
    };
    topPunters: Array<{
        id: number;
        username: string;
        subscribers_count: number;
        total_bets: number;
    }>;
    recentUsers: Array<{
        id: number;
        username: string;
        email: string;
        role: string;
        created_at: string;
    }>;
    recentPayments: Array<{
        id: number;
        amount: number;
        payment_status: string;
        created_at: string;
        user: {
            username: string;
        };
    }>;
    chartData: Array<{
        date: string;
        users: number;
        bets: number;
        revenue: number;
    }>;
    systemHealth: {
        database: string;
        storage: string;
        cache: string;
        queue: string;
    };
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({
    admin,
    stats,
    topPunters,
    recentUsers,
    recentPayments,
    chartData,
    systemHealth
}) => {

    // Toast notifications
    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

    const formatCurrency = (amount: number) => {
        return new Intl.NumberFormat('en-NG', {
            style: 'currency',
            currency: 'NGN'
        }).format(amount);
    };

    const formatDate = (dateString: string) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            month: 'short',
            day: 'numeric',
            year: 'numeric'
        });
    };

    const getHealthStatusColor = (status: string) => {
        return status === 'healthy' ? 'text-success' : 'text-danger';
    };

    const getHealthStatusIcon = (status: string) => {
        return status === 'healthy' ? CheckCircle : AlertCircle;
    };

    return (
        <AdminLayout admin={admin}>
            <Head title="Admin Dashboard - Lex4Sure" />

            <div className="container-fluid">
                {/* Welcome Section */}
                <div className="row mb-4">
                    <div className="col-12">
                        <div className="d-flex justify-content-between align-items-center">
                            <div>
                                <h1 className="text-white mb-2">Welcome back, {admin.name}! 👋</h1>
                                <p className="text-white-50 mb-0">Here's what's happening with Lex4Sure today.</p>
                            </div>
                            <div className="text-end">
                                <div className="text-brand-yellow fw-bold">{new Date().toLocaleDateString('en-US', {
                                    weekday: 'long',
                                    year: 'numeric',
                                    month: 'long',
                                    day: 'numeric'
                                })}</div>
                                <div className="text-white-50">{new Date().toLocaleTimeString('en-US', {
                                    hour: '2-digit',
                                    minute: '2-digit'
                                })}</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Key Stats Cards */}
                <div className="row mb-4">
                    <div className="col-xl-3 col-md-6 mb-4">
                        <div className="card bg-gradient border-0 h-100 stat-card"
                             style={{ background: 'linear-gradient(135deg, var(--brand-purple), var(--brand-pink))' }}>
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div className="text-white-50 small">Total Users</div>
                                        <div className="text-white display-6 fw-bold">{stats.totalUsers.toLocaleString()}</div>
                                        <div className="text-success small">
                                            +{stats.todayUsers} today
                                        </div>
                                    </div>
                                    <div className="text-white opacity-75">
                                        <Users size={48} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-3 col-md-6 mb-4">
                        <div className="card bg-gradient border-0 h-100 stat-card"
                             style={{ background: 'linear-gradient(135deg, var(--brand-yellow), #ffa726)' }}>
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div className="text-brand-dark small">Total Revenue</div>
                                        <div className="text-brand-dark display-6 fw-bold">{formatCurrency(stats.totalRevenue)}</div>
                                        <div className="text-success small">
                                            +{formatCurrency(stats.todayRevenue)} today
                                        </div>
                                    </div>
                                    <div className="text-brand-dark opacity-75">
                                        <DollarSign size={48} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-3 col-md-6 mb-4">
                        <div className="card bg-gradient border-0 h-100 stat-card"
                             style={{ background: 'linear-gradient(135deg, #28a745, #20c997)' }}>
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div className="text-white-50 small">Total Bets</div>
                                        <div className="text-white display-6 fw-bold">{stats.totalBets.toLocaleString()}</div>
                                        <div className="text-warning small">
                                            +{stats.todayBets} today
                                        </div>
                                    </div>
                                    <div className="text-white opacity-75">
                                        <Target size={48} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="col-xl-3 col-md-6 mb-4">
                        <div className="card bg-gradient border-0 h-100 stat-card"
                             style={{ background: 'linear-gradient(135deg, #dc3545, #fd7e14)' }}>
                            <div className="card-body p-4">
                                <div className="d-flex justify-content-between align-items-center">
                                    <div>
                                        <div className="text-white-50 small">Active Subscriptions</div>
                                        <div className="text-white display-6 fw-bold">{stats.totalSubscriptions.toLocaleString()}</div>
                                        <div className="text-warning small">
                                            {stats.totalPunters} punters
                                        </div>
                                    </div>
                                    <div className="text-white opacity-75">
                                        <TrendingUp size={48} />
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Charts and Activity Row */}
                <div className="row mb-4">
                    {/* Activity Chart */}
                    <div className="col-lg-8 mb-4">
                        <div className="card bg-dark border-secondary h-100">
                            <div className="card-header bg-ash border-secondary">
                                <h5 className="text-white mb-0">
                                    <Activity size={20} className="me-2" />
                                    7-Day Activity Overview
                                </h5>
                            </div>
                            <div className="card-body">
                                <div className="table-responsive">
                                    <table className="table table-dark table-hover">
                                        <thead>
                                            <tr>
                                                <th>Date</th>
                                                <th>New Users</th>
                                                <th>Bets Placed</th>
                                                <th>Revenue</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {chartData.map((day, index) => (
                                                <tr key={index}>
                                                    <td className="text-brand-yellow">{day.date}</td>
                                                    <td>{day.users}</td>
                                                    <td>{day.bets}</td>
                                                    <td>{formatCurrency(day.revenue)}</td>
                                                </tr>
                                            ))}
                                        </tbody>
                                    </table>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* System Health */}
                    <div className="col-lg-4 mb-4">
                        <div className="card bg-dark border-secondary h-100">
                            <div className="card-header bg-ash border-secondary">
                                <h5 className="text-white mb-0">
                                    <Activity size={20} className="me-2" />
                                    System Health
                                </h5>
                            </div>
                            <div className="card-body">
                                {Object.entries(systemHealth).map(([service, status]) => {
                                    const Icon = getHealthStatusIcon(status);
                                    return (
                                        <div key={service} className="d-flex justify-content-between align-items-center mb-3">
                                            <div className="d-flex align-items-center">
                                                <Icon size={16} className={`me-2 ${getHealthStatusColor(status)}`} />
                                                <span className="text-white text-capitalize">{service}</span>
                                            </div>
                                            <span className={`badge ${status === 'healthy' ? 'bg-success' : 'bg-danger'}`}>
                                                {status}
                                            </span>
                                        </div>
                                    );
                                })}
                                <div className="text-center mt-4">
                                    <small className="text-white-50">
                                        <Clock size={14} className="me-1" />
                                        Last checked: {new Date().toLocaleTimeString()}
                                    </small>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Tables Row */}
                <div className="row">
                    {/* Top Punters */}
                    <div className="col-lg-4 mb-4">
                        <div className="card bg-dark border-secondary h-100">
                            <div className="card-header bg-ash border-secondary">
                                <h5 className="text-white mb-0">
                                    <Award size={20} className="me-2" />
                                    Top Punters
                                </h5>
                            </div>
                            <div className="card-body">
                                {topPunters.map((punter, index) => (
                                    <div key={punter.id} className="d-flex justify-content-between align-items-center mb-3 p-2 rounded bg-ash">
                                        <div className="d-flex align-items-center">
                                            <div className="badge bg-brand-yellow text-brand-dark me-2">
                                                #{index + 1}
                                            </div>
                                            <div>
                                                <div className="text-white fw-semibold">{punter.username}</div>
                                                <small className="text-white-50">{punter.total_bets} bets</small>
                                            </div>
                                        </div>
                                        <div className="text-end">
                                            <div className="text-brand-yellow fw-bold">{punter.subscribers_count}</div>
                                            <small className="text-white-50">subscribers</small>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Recent Users */}
                    <div className="col-lg-4 mb-4">
                        <div className="card bg-dark border-secondary h-100">
                            <div className="card-header bg-ash border-secondary">
                                <h5 className="text-white mb-0">
                                    <Users size={20} className="me-2" />
                                    Recent Users
                                </h5>
                            </div>
                            <div className="card-body">
                                {recentUsers.map((user) => (
                                    <div key={user.id} className="d-flex justify-content-between align-items-center mb-3 p-2 rounded bg-ash">
                                        <div>
                                            <div className="text-white fw-semibold">{user.username}</div>
                                            <small className="text-white-50">{user.email}</small>
                                        </div>
                                        <div className="text-end">
                                            <div className={`badge ${user.role === 'punter' ? 'bg-brand-purple' : 'bg-secondary'}`}>
                                                {user.role}
                                            </div>
                                            <div className="text-white-50 small">{formatDate(user.created_at)}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* Recent Payments */}
                    <div className="col-lg-4 mb-4">
                        <div className="card bg-dark border-secondary h-100">
                            <div className="card-header bg-ash border-secondary">
                                <h5 className="text-white mb-0">
                                    <DollarSign size={20} className="me-2" />
                                    Recent Payments
                                </h5>
                            </div>
                            <div className="card-body">
                                {recentPayments.map((payment) => (
                                    <div key={payment.id} className="d-flex justify-content-between align-items-center mb-3 p-2 rounded bg-ash">
                                        <div>
                                            <div className="text-white fw-semibold">{payment.user.username}</div>
                                            <small className="text-white-50">{formatDate(payment.created_at)}</small>
                                        </div>
                                        <div className="text-end">
                                            <div className="text-brand-yellow fw-bold">{formatCurrency(payment.amount)}</div>
                                            <div className="badge bg-success small">{payment.payment_status}</div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </AdminLayout>
    );
};

export default AdminDashboard;