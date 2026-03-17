import { useLocation } from 'react-router-dom';

const Footer = () => {
    const location = useLocation();
    const isLogin = location.pathname === '/login';

    if (isLogin) return null;

    return (
        <footer className="bg-slate-800 text-slate-300">
            <div className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
                <div className="md:flex md:items-center md:justify-between">
                    <div className="flex justify-center md:justify-start space-x-6 md:order-2">
                        <span className="text-sm">Terms of Service</span>
                        <span className="text-sm">Privacy Policy</span>
                        <span className="text-sm">Contact Support</span>
                    </div>
                    <div className="mt-8 md:mt-0 md:order-1 flex flex-col items-center md:items-start">
                        <span className="text-xl font-bold text-white mb-2">Clinic Queue</span>
                        <p className="text-base text-slate-400">
                            &copy; {new Date().getFullYear()} Clinic Queue Management System. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
