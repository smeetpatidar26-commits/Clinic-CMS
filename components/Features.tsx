import { motion } from 'framer-motion';
import { HiOutlineUserGroup, HiOutlineClock, HiOutlineDocumentText, HiOutlineDesktopComputer } from 'react-icons/hi';

const features = [
    {
        name: 'Role-based Access',
        description: 'Distinct dashboards for Admins, Doctors, Receptionists, and Patients.',
        icon: HiOutlineUserGroup,
    },
    {
        name: 'Real-time Queue Status',
        description: 'Track patient statuses instantly (Waiting, In Progress, Done).',
        icon: HiOutlineClock,
    },
    {
        name: 'Medical Records',
        description: 'Add and review patient prescriptions and medical reports in one place.',
        icon: HiOutlineDocumentText,
    },
    {
        name: 'TV Display Mode',
        description: 'Dedicated view for waiting room displays to keep patients informed.',
        icon: HiOutlineDesktopComputer,
    },
];

const Features = () => {
    return (
        <div className="py-12 bg-slate-50">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="lg:text-center">
                    <h2 className="text-base text-teal-600 font-semibold tracking-wide uppercase">Features</h2>
                    <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-slate-900 sm:text-4xl">
                        A Better Way to Manage Clinics
                    </p>
                    <p className="mt-4 max-w-2xl text-xl text-slate-500 lg:mx-auto">
                        Everything you need to run your healthcare facility efficiently.
                    </p>
                </div>

                <div className="mt-10">
                    <dl className="space-y-10 md:space-y-0 md:grid md:grid-cols-2 lg:grid-cols-4 md:gap-x-8 md:gap-y-10">
                        {features.map((feature, index) => (
                            <motion.div
                                key={feature.name}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ duration: 0.5, delay: index * 0.1 }}
                                className="relative bg-white p-6 rounded-xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
                            >
                                <dt>
                                    <div className="absolute flex items-center justify-center h-12 w-12 rounded-md bg-teal-500 text-white">
                                        <feature.icon className="h-6 w-6" aria-hidden="true" />
                                    </div>
                                    <p className="ml-16 text-lg leading-6 font-medium text-slate-900">{feature.name}</p>
                                </dt>
                                <dd className="mt-2 ml-16 text-base text-slate-500">{feature.description}</dd>
                            </motion.div>
                        ))}
                    </dl>
                </div>
            </div>
        </div>
    );
};

export default Features;
