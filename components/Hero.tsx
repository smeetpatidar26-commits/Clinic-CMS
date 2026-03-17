import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const Hero = () => {
    return (
        <div className="relative bg-white overflow-hidden">
            <div className="max-w-7xl mx-auto">
                <div className="relative z-10 pb-8 bg-white sm:pb-16 md:pb-20 lg:max-w-2xl lg:w-full lg:pb-28 xl:pb-32 pt-20">
                    <main className="mt-10 mx-auto max-w-7xl px-4 sm:mt-12 sm:px-6 md:mt-16 lg:mt-20 lg:px-8 xl:mt-28">
                        <div className="sm:text-center lg:text-left">
                            <motion.h1
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5 }}
                                className="text-4xl tracking-tight font-extrabold text-slate-900 sm:text-5xl md:text-6xl"
                            >
                                <span className="block xl:inline">Streamline your clinic with</span>{' '}
                                <span className="block text-teal-600 xl:inline">smart queuing</span>
                            </motion.h1>
                            <motion.p
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.2 }}
                                className="mt-3 text-base text-slate-500 sm:mt-5 sm:text-lg sm:max-w-xl sm:mx-auto md:mt-5 md:text-xl lg:mx-0"
                            >
                                Efficiently manage patient flow, reduce wait times, and improve overall satisfaction. The Clinic Queue Management System handles appointments, walk-ins, and statuses seamlessly.
                            </motion.p>
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.5, delay: 0.4 }}
                                className="mt-5 sm:mt-8 sm:flex sm:justify-center lg:justify-start"
                            >
                                <div className="rounded-md shadow">
                                    <Link
                                        to="/login"
                                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-white bg-teal-600 hover:bg-teal-700 md:py-4 md:text-lg md:px-10 transition-colors"
                                    >
                                        Get started
                                    </Link>
                                </div>
                                <div className="mt-3 sm:mt-0 sm:ml-3">
                                    <Link
                                        to="/dashboard"
                                        className="w-full flex items-center justify-center px-8 py-3 border border-transparent text-base font-medium rounded-md text-teal-700 bg-teal-100 hover:bg-teal-200 md:py-4 md:text-lg md:px-10 transition-colors"
                                    >
                                        Live Demo
                                    </Link>
                                </div>
                            </motion.div>
                        </div>
                    </main>
                </div>
            </div>
            <div className="lg:absolute lg:inset-y-0 lg:right-0 lg:w-1/2 flex items-center justify-center bg-teal-50">
                <div className="p-8 hidden lg:block">
                    {/* Abstract representation of a queue interface */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.6, delay: 0.3 }}
                        className="w-full h-80 bg-white rounded-xl shadow-xl border border-gray-100 p-6 flex flex-col gap-4"
                    >
                        <div className="w-1/2 h-6 bg-slate-200 rounded animate-pulse"></div>
                        <div className="w-full h-12 bg-teal-50 rounded-lg flex items-center p-4 gap-4">
                            <div className="w-8 h-8 rounded-full bg-teal-200"></div>
                            <div className="w-48 h-4 bg-slate-300 rounded"></div>
                            <div className="ml-auto w-20 h-6 bg-yellow-400 rounded-full opacity-50"></div>
                        </div>
                        <div className="w-full h-12 bg-teal-50 rounded-lg flex items-center p-4 gap-4">
                            <div className="w-8 h-8 rounded-full bg-teal-200"></div>
                            <div className="w-32 h-4 bg-slate-300 rounded"></div>
                            <div className="ml-auto w-20 h-6 bg-blue-400 rounded-full opacity-50"></div>
                        </div>
                        <div className="w-full h-12 bg-teal-50 rounded-lg flex items-center p-4 gap-4">
                            <div className="w-8 h-8 rounded-full bg-teal-200"></div>
                            <div className="w-40 h-4 bg-slate-300 rounded"></div>
                            <div className="ml-auto w-20 h-6 bg-green-400 rounded-full opacity-50"></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Hero;
