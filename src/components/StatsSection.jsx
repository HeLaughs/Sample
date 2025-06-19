import React from 'react';
import StatItem from './StatItem';

function StatsSection() {
  const stats = [
    { number: '5,000+', description: 'Children educated' },
    { number: '300+', description: 'Community programs launched' },
    { number: '1 million+', description: 'Lives impacted' }
  ];

  return (
    <section className="py-16 bg-gray-100">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-center text-orange-600 mb-12">MAKING A DIFFERENCE</h2>
        
        <div className="flex flex-col md:flex-row justify-around text-center gap-8">
          {stats.map((stat, index) => (
            <StatItem 
              key={index} 
              number={stat.number} 
              description={stat.description} 
            />
          ))}
        </div>
      </div>
    </section>
  );
}

export default StatsSection;