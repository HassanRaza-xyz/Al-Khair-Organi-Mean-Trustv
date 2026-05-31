import React from 'react';

const Projects = () => {
  const projects = [
    {
      title: "School Meal Program",
      description: "Providing daily nutritious lunches to children in underprivileged schools to improve focus and attendance.",
      image: "https://images.unsplash.com/photo-1542810634-71277d95dcbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tag: "Health"
    },
    {
      title: "Senior Citizen Support",
      description: "Delivering hot, organic meals to elderly individuals who are unable to cook for themselves.",
      image: "https://images.unsplash.com/photo-1516627145497-ae6968895b74?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tag: "Care"
    },
    {
      title: "Mobile Kitchen Unit",
      description: "Our mobile vans travel to remote areas to distribute cooked meals and emergency food supplies.",
      image: "https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80",
      tag: "Emergency"
    }
  ];

  return (
    <section id="projects" className="py-24">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-8">
          <div>
            <h2 className="text-emerald-600 font-bold uppercase tracking-wider">What We Do</h2>
            <p className="mt-2 text-4xl font-extrabold text-gray-900">Current Initiatives</p>
          </div>
          <button className="text-emerald-600 font-bold hover:text-emerald-700 flex items-center transition-colors">
            View All Projects 
            <span className="ml-2">→</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <div key={index} className="group cursor-pointer overflow-hidden rounded-3xl shadow-lg">
              <div className="relative h-64 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute top-4 left-4 bg-emerald-600 text-white px-4 py-1 rounded-full text-sm font-bold">
                  {project.tag}
                </div>
              </div>
              <div className="p-8 bg-white">
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{project.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{project.description}</p>
                <div className="h-1 w-full bg-gray-100 rounded-full overflow-hidden">
                  <div className="h-full bg-emerald-600 w-1/3 group-hover:w-full transition-all duration-700"></div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Projects;
