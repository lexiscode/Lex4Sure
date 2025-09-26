import React, { useState, useEffect } from 'react';
import { Link, router, usePage } from '@inertiajs/react';
import '../../css/betCal.css';
import { toast, ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { ThemeProvider, useTheme } from '@/Contexts/ThemeContext';
import {
    LayoutDashboard,
    Users,
    DollarSign,
    BarChart3,
    Settings,
    LogOut,
    Menu,
    Shield,
    Bell,
    Search,
    Sun,
    Moon
} from 'lucide-react';

interface AdminLayoutProps {
    children: React.ReactNode;
    admin?: {
        id: number;
        name: string;
        email: string;
    };
}

const AdminLayoutContent: React.FC<AdminLayoutProps> = ({ children, admin }) => {
    const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
    const { theme, toggleTheme } = useTheme();

    // Toast notifications (optional - mainly for logout success messages)
    const { flash } = usePage().props as any;
    useEffect(() => {
        if (flash?.status) {
            toast[flash?.type || 'info'](flash.status);
        }
    }, [flash]);

    const handleLogout = () => {
        router.post(route('admin.logout'));
    };

    // Theme-based classes
    const getThemeClasses = (baseClasses: string) => {
        if (theme === 'light') {
            return baseClasses
                .replace(/bg-brand-dark/g, 'bg-light')
                .replace(/bg-dark/g, 'bg-white')
                .replace(/bg-ash/g, 'bg-light')
                .replace(/text-white/g, 'text-dark')
                .replace(/text-white-50/g, 'text-muted')
                .replace(/border-secondary/g, 'border-light');
        }
        return baseClasses;
    };

    const navigation = [
        {
            name: 'Dashboard',
            href: route('admin.dashboard'),
            icon: LayoutDashboard,
            current: true
        },
        {
            name: 'Users',
            href: '#',
            icon: Users,
            current: false
        },
        {
            name: 'Payments',
            href: '#',
            icon: DollarSign,
            current: false
        },
        {
            name: 'Analytics',
            href: '#',
            icon: BarChart3,
            current: false
        },
        {
            name: 'Settings',
            href: '#',
            icon: Settings,
            current: false
        }
    ];

    return (
        <div className={getThemeClasses("min-vh-100 bg-brand-dark")} style={{ transition: 'all 0.3s ease' }}>
            {/* Sidebar */}
            <div className={`position-fixed top-0 start-0 h-100 ${getThemeClasses("bg-dark border-end border-secondary")} transition-all ${
                sidebarCollapsed ? 'sidebar-collapsed' : 'sidebar-expanded'
            }`} style={{
                width: sidebarCollapsed ? '80px' : '280px',
                zIndex: 1000,
                transition: 'width 0.3s ease'
            }}>

                {/* Logo */}
                <div className={getThemeClasses("p-4 border-bottom border-secondary")}>
                    <div className="d-flex align-items-center">
                        <Shield size={32} className="text-brand-yellow" />
                        {!sidebarCollapsed && (
                            <div className="ms-3">
                                <h5 className={getThemeClasses("text-white mb-0 fw-bold")}>Admin Panel</h5>
                                <small className="text-brand-yellow">Lex4Sure</small>
                            </div>
                        )}
                    </div>
                </div>

                {/* Navigation */}
                <nav className="p-3">
                    <ul className="list-unstyled">
                        {navigation.map((item) => {
                            const Icon = item.icon;
                            return (
                                <li key={item.name} className="mb-2">
                                    <Link
                                        href={item.href}
                                        className={`d-flex align-items-center p-3 rounded text-decoration-none transition-all ${
                                            item.current
                                                ? 'bg-brand-purple text-white'
                                                : getThemeClasses('text-white-50 hover-card')
                                        }`}
                                    >
                                        <Icon size={20} />
                                        {!sidebarCollapsed && (
                                            <span className="ms-3">{item.name}</span>
                                        )}
                                    </Link>
                                </li>
                            );
                        })}
                    </ul>
                </nav>

                {/* User Profile */}
                {admin && (
                    <div className="position-absolute bottom-0 w-100 p-3 border-top border-secondary">
                        <div className="d-flex align-items-center">
                            <div className="bg-brand-yellow rounded-circle d-flex align-items-center justify-content-center"
                                 style={{ width: '40px', height: '40px' }}>
                                <span className="fw-bold text-brand-dark">
                                    {admin.name.charAt(0).toUpperCase()}
                                </span>
                            </div>
                            {!sidebarCollapsed && (
                                <div className="ms-3 flex-grow-1">
                                    <div className="text-white fw-semibold">{admin.name}</div>
                                    <div className="text-white-50 small">{admin.email}</div>
                                </div>
                            )}
                        </div>
                        {!sidebarCollapsed && (
                            <button
                                onClick={handleLogout}
                                className="btn btn-outline-danger btn-sm w-100 mt-3"
                            >
                                <LogOut size={16} className="me-2" />
                                Logout
                            </button>
                        )}
                    </div>
                )}
            </div>

            {/* Main Content */}
            <div className={`transition-all ${
                sidebarCollapsed ? 'main-content-collapsed' : 'main-content-expanded'
            }`} style={{
                marginLeft: sidebarCollapsed ? '80px' : '280px',
                transition: 'margin-left 0.3s ease'
            }}>

                {/* Top Navigation */}
                <header className={getThemeClasses("bg-ash border-bottom border-secondary p-3 sticky-top")}>
                    <div className="d-flex align-items-center justify-content-between">
                        <div className="d-flex align-items-center">
                            <button
                                onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
                                className="btn btn-outline-secondary me-3"
                            >
                                <Menu size={20} />
                            </button>
                            <h4 className={getThemeClasses("text-white mb-0")}>Admin Dashboard</h4>
                        </div>

                        <div className="d-flex align-items-center gap-3">
                            {/* Search */}
                            <div className="position-relative">
                                <Search size={16} className="position-absolute top-50 start-0 translate-middle-y ms-3 text-white-50" />
                                <input
                                    type="search"
                                    className="form-control custom-input ps-5"
                                    placeholder="Search..."
                                    style={{ width: '300px' }}
                                />
                            </div>

                            {/* Notifications */}
                            <button className="btn btn-outline-secondary position-relative">
                                <Bell size={20} />
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-danger">
                                    3
                                </span>
                            </button>

                            {/* Theme Toggle */}
                            <button
                                onClick={toggleTheme}
                                className="btn btn-outline-secondary position-relative theme-toggle-btn"
                                title={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
                            >
                                {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
                                <span className="position-absolute top-0 start-100 translate-middle badge rounded-pill bg-brand-yellow text-dark small">
                                    {theme === 'dark' ? 'L' : 'D'}
                                </span>
                            </button>

                            {/* Admin Info */}
                            {admin && (
                                <div className="d-flex align-items-center">
                                    <div className="bg-brand-yellow rounded-circle d-flex align-items-center justify-content-center me-2"
                                         style={{ width: '32px', height: '32px' }}>
                                        <span className="fw-bold text-brand-dark small">
                                            {admin.name.charAt(0).toUpperCase()}
                                        </span>
                                    </div>
                                    <span className="text-white">{admin.name}</span>
                                </div>
                            )}
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="p-4">
                    {children}
                </main>
            </div>

            {/* Toast Container */}
            <ToastContainer
                position="top-right"
                autoClose={3000}
                hideProgressBar={true}
                newestOnTop
                closeOnClick
                pauseOnFocusLoss
                draggable
                pauseOnHover
                theme="dark"
            />
        </div>
    );
};

const AdminLayout: React.FC<AdminLayoutProps> = ({ children, admin }) => {
    return (
        <ThemeProvider>
            <AdminLayoutContent admin={admin}>
                {children}
            </AdminLayoutContent>
        </ThemeProvider>
    );
};

export default AdminLayout;