import React from 'react';
import { name, skills } from './ProductCards';
const role = "Providing Solutions for Your Digital Needs";
const projects = 47;

const Dashboard = () => {
  return (
    <div className="p-4">
      <div className="flex flex-col gap-6 p-8 max-w-6xl mx-auto w-full bg-white m-5 rounded-2xl shadow-lg border border-slate-100">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Dashboard</h1>
          <h2 className="text-lg font-semibold text-slate-700 mt-2">Hey {name}</h2>
          <span className="text-sm text-blue-600 font-medium">{role}</span>
        </div>

        <div>
          <span className="text-sm font-medium text-gray-500">Our Statistics</span>

          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mt-3">
            {/* Box 1 */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm">
              <h3 className="text-2xl font-bold text-slate-800">{projects}+</h3>
              <span className="text-sm text-gray-500">Projects Completed</span>
            </div>
            {/* Box 2 */}
            <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl shadow-sm">
              <h3 className="text-2xl font-bold text-slate-800">{skills.length}</h3>
              <span className="text-sm text-gray-500">Technologies</span>
            </div>
          </div>

          <div className="mt-6">
            <span className="block text-sm font-medium text-gray-500 mb-3">Our Services</span>
            <div className="flex flex-wrap gap-2">
              {skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
