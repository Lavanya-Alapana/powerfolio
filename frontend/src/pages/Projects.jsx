import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MagnifyingGlassIcon, FunnelIcon, XMarkIcon } from '@heroicons/react/24/outline';
import ProjectCard from '../components/projects/ProjectCard';

// Mock data - replace with actual API call
const projects = [
  {
    id: 1,
    title: 'E-commerce Platform',
    description: 'A full-stack e-commerce platform with React, Node.js, and MongoDB.',
    tags: ['React', 'Node.js', 'MongoDB', 'Full Stack'],
    category: 'Full Stack',
    author: { name: 'Jane Smith', role: 'Full Stack Developer' },
    date: 'Oct 15, 2023',
    datetime: '2023-10-15',
    href: '/projects/1',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 2,
    title: 'Task Management App',
    description: 'A task management application built with React and Firebase.',
    tags: ['React', 'Firebase', 'Tailwind CSS'],
    category: 'Web App',
    author: { name: 'John Doe', role: 'Frontend Developer' },
    date: 'Nov 02, 2023',
    datetime: '2023-11-02',
    href: '/projects/2',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 3,
    title: 'AI Image Generator',
    description: 'Generate images using AI with a simple text prompt.',
    tags: ['Python', 'TensorFlow', 'React', 'AI/ML'],
    category: 'AI/ML',
    author: { name: 'Alex Johnson', role: 'ML Engineer' },
    date: 'Sep 20, 2023',
    datetime: '2023-09-20',
    href: '/projects/3',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 4,
    title: 'Fitness Tracker',
    description: 'Track your workouts and nutrition with this mobile app.',
    tags: ['React Native', 'Firebase', 'Redux'],
    category: 'Mobile App',
    author: { name: 'Sarah Williams', role: 'Mobile Developer' },
    date: 'Nov 10, 2023',
    datetime: '2023-11-10',
    href: '/projects/4',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 5,
    title: 'Weather Dashboard',
    description: 'Real-time weather information with 5-day forecast.',
    tags: ['JavaScript', 'API', 'CSS'],
    category: 'Frontend',
    author: { name: 'Mike Chen', role: 'Frontend Developer' },
    date: 'Oct 28, 2023',
    datetime: '2023-10-28',
    href: '/projects/5',
    githubUrl: '#',
    liveUrl: '#',
  },
  {
    id: 6,
    title: 'Recipe Finder',
    description: 'Find recipes based on ingredients you have at home.',
    tags: ['React', 'Node.js', 'MongoDB', 'API'],
    category: 'Full Stack',
    author: { name: 'Emily Davis', role: 'Full Stack Developer' },
    date: 'Nov 15, 2023',
    datetime: '2023-11-15',
    href: '/projects/6',
    githubUrl: '#',
    liveUrl: '#',
  },
];

const allTags = [...new Set(projects.flatMap(project => project.tags))];

export default function Projects() {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedTags, setSelectedTags] = useState([]);
  const [showFilters, setShowFilters] = useState(false);

  const filteredProjects = projects.filter(project => {
    const matchesSearch = project.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
      project.tags.some(tag => tag.toLowerCase().includes(searchTerm.toLowerCase()));

    const matchesTags = selectedTags.length === 0 ||
      selectedTags.every(tag => project.tags.includes(tag));

    return matchesSearch && matchesTags;
  });

  const toggleTag = (tag) => {
    setSelectedTags(prev =>
      prev.includes(tag)
        ? prev.filter(t => t !== tag)
        : [...prev, tag]
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 pt-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="text-center mb-16">
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-4xl font-bold tracking-tight text-slate-900 sm:text-5xl font-display"
          >
            Explore Projects
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-4 text-lg leading-8 text-slate-600 max-w-2xl mx-auto"
          >
            Discover amazing projects built by our community of talented developers.
          </motion.p>
        </div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-12 max-w-4xl mx-auto"
        >
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-grow group">
              <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                <MagnifyingGlassIcon className="h-5 w-5 text-slate-400 group-focus-within:text-indigo-500 transition-colors" />
              </div>
              <input
                type="text"
                className="block w-full pl-11 pr-4 py-3 border-0 ring-1 ring-slate-200 rounded-xl leading-5 bg-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 shadow-sm transition-all"
                placeholder="Search projects by title, description, or tags..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <button
              onClick={() => setShowFilters(!showFilters)}
              className={`inline-flex items-center px-6 py-3 border-0 ring-1 ring-slate-200 rounded-xl shadow-sm text-sm font-medium transition-all ${showFilters
                  ? 'bg-indigo-50 text-indigo-700 ring-indigo-200'
                  : 'bg-white text-slate-700 hover:bg-slate-50'
                }`}
            >
              <FunnelIcon className="h-5 w-5 mr-2" />
              Filters
            </button>
          </div>

          {/* Tags Filter */}
          <AnimatePresence>
            {showFilters && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden"
              >
                <div className="bg-white p-6 rounded-2xl shadow-sm ring-1 ring-slate-200 mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="text-sm font-semibold text-slate-900">Filter by Technologies</h3>
                    {selectedTags.length > 0 && (
                      <button
                        onClick={() => setSelectedTags([])}
                        className="text-xs font-medium text-indigo-600 hover:text-indigo-800 flex items-center gap-1"
                      >
                        <XMarkIcon className="h-3 w-3" />
                        Clear all
                      </button>
                    )}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {allTags.map((tag) => (
                      <button
                        key={tag}
                        onClick={() => toggleTag(tag)}
                        className={`px-4 py-1.5 rounded-full text-sm font-medium transition-all ${selectedTags.includes(tag)
                            ? 'bg-indigo-600 text-white shadow-md shadow-indigo-200'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                          }`}
                      >
                        {tag}
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>

        {/* Projects Grid */}
        {filteredProjects.length > 0 ? (
          <motion.div
            layout
            className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence>
              {filteredProjects.map((project) => (
                <ProjectCard key={project.id} project={project} />
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-24"
          >
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-slate-100 mb-4">
              <MagnifyingGlassIcon className="h-8 w-8 text-slate-400" />
            </div>
            <h3 className="text-lg font-semibold text-slate-900 mb-1">No projects found</h3>
            <p className="text-slate-500">
              Try adjusting your search or filter to find what you're looking for.
            </p>
            <button
              onClick={() => {
                setSearchTerm('');
                setSelectedTags([]);
              }}
              className="mt-6 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-indigo-700 bg-indigo-100 hover:bg-indigo-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500 transition-colors"
            >
              Clear all filters
            </button>
          </motion.div>
        )}
      </div>
    </div>
  );
}

