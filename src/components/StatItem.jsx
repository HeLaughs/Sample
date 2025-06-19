import React from 'react';

function StatItem({ number, description }) {
    return (
        <div className="flex flex-col items-center">
      <span className="text-4xl font-bold text-orange-600">{number}</span>
      <span className="mt-2 text-lg text-gray-700">{description}</span>
    </div>
    );
};

export default StatItem;