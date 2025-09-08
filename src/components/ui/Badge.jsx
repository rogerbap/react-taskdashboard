import React from 'react';
import { getPriorityConfig } from '../../utils/taskUtils.js';

const Badge = ({ children, variant = 'default', icon: Icon }) => {
    const variants = {
        default: 'bg-gray-100 text-gray-800 border-gray-200',
        priority: getPriorityConfig,
        overdue: 'bg-red-100 text-red-800 border-red-200',
        date: 'bg-blue-100 text-blue-800 border-blue-200',
        user: 'bg-purple-100 text-purple-800 border-purple-200'
    };

    const className = typeof variants[variant] === 'function'
        ? `${variants[variant](children.toLowerCase()).bg} ${variants[variant](children.toLowerCase()).text} ${variants[variant](children.toLowerCase()).border}`
        : variants[variant];

    return (
        <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${className}`}>
            {Icon && <Icon size={12} className="mr-1" />}
            {children}
        </span>
    );
};

export default Badge;