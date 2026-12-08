import React from 'react'
export const name = 'Visitor! 👋';
export const skills = ["App Development", "UI/UX Design", "Backend Development", "Cyber Security", "Database Management", "Cloud Computing", "DevOps", "AI", "Blockchain", "Mobile App Development", "Web Development"];

const ProductCards = (data) => {
  return (
    <div className="w-72 overflow-hidden rounded-2xl bg-white shadow-xl border border-slate-100 hover:shadow-2xl transition-shadow duration-300 cursor-pointer">
      {/* Top Gradient Banner */}
      <img src="https://images.unsplash.com/photo-1619410283995-43d9134e7656?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=NHwxMjA3fDA%3D" alt="" className='h-24 w-full' />

      {/* Card Body */}
      <div className="flex flex-col items-center px-5 pb-6 text-center">
        {/* Overlapping Profile Picture */}
        <img
          src={data.img}
          alt="Ali"
          className="-mt-10 size-20 rounded-full border-4 border-white object-cover shadow-md"
        />

        {/* Name & Role */}
        <h2 className="mt-3 text-xl font-bold text-slate-800">{data.name}</h2>
        <p className="text-sm font-medium text-blue-600">
          {data.role}
        </p>

        {/* Location */}
        <span className="mt-1 text-xs text-slate-500">
           {data.location}
        </span>

        {/* Divider */}
        <div className="my-4 h-px w-full bg-slate-100" />

        {/* Skills as Badges */}
        <div className="flex flex-wrap justify-center gap-1.5">
          {['Critical Thinking', 'HTML', 'Python', 'Javascript' , 'React'].map((skill) => (
            <span key={skill} className="rounded-full bg-blue-50 px-2.5 py-1 text-xs font-medium text-blue-700" >
              {skill}
            </span>
          ))}

        </div>
      </div>
    </div>

  )
}
export default ProductCards