'use client';

import { MapPin, Briefcase, Clock, DollarSign, Filter } from 'lucide-react';

const jobs = [
  {
    id: 1,
    title: 'Senior Frontend Developer',
    company: 'TechCorp',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120K - $160K',
    description: 'We are looking for an experienced frontend developer to join our growing team.',
    tags: ['React', 'TypeScript', 'Tailwind CSS'],
  },
  {
    id: 2,
    title: 'Product Manager',
    company: 'StartupXYZ',
    location: 'Remote',
    type: 'Full-time',
    salary: '$100K - $140K',
    description: 'Lead product strategy and development for our SaaS platform.',
    tags: ['Product Strategy', 'Analytics', 'Leadership'],
  },
  {
    id: 3,
    title: 'UX/UI Designer',
    company: 'DesignStudio',
    location: 'New York, NY',
    type: 'Contract',
    salary: '$80K - $120K',
    description: 'Design beautiful and intuitive user interfaces for our products.',
    tags: ['Figma', 'User Research', 'Prototyping'],
  },
  {
    id: 4,
    title: 'Backend Engineer',
    company: 'CloudSystems',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$130K - $180K',
    description: 'Build scalable backend systems using modern technologies.',
    tags: ['Node.js', 'PostgreSQL', 'AWS'],
  },
  {
    id: 5,
    title: 'Data Scientist',
    company: 'DataFirst',
    location: 'Boston, MA',
    type: 'Full-time',
    salary: '$110K - $160K',
    description: 'Analyze complex datasets and build predictive models.',
    tags: ['Python', 'Machine Learning', 'SQL'],
  },
  {
    id: 6,
    title: 'DevOps Engineer',
    company: 'InfraCloud',
    location: 'Remote',
    type: 'Full-time',
    salary: '$115K - $155K',
    description: 'Manage and optimize our cloud infrastructure and deployment pipelines.',
    tags: ['Kubernetes', 'Docker', 'AWS'],
  },
];

export default function SearchPage() {
  return (
    <div className="p-8 space-y-6">
      {/* Search and Filters */}
      <div className="bg-card rounded-lg border border-border p-6">
        <div className="flex gap-4 mb-6">
          <input
            type="text"
            placeholder="Job title or keyword..."
            className="flex-1 px-4 py-3 rounded-lg bg-muted text-foreground placeholder-muted-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <input
            type="text"
            placeholder="Location..."
            className="w-48 px-4 py-3 rounded-lg bg-muted text-foreground placeholder-muted-foreground border border-border focus:outline-none focus:ring-2 focus:ring-primary"
          />
          <button className="px-6 py-3 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-all font-medium">
            Search
          </button>
        </div>

        {/* Advanced Filters */}
        <div className="flex gap-3 flex-wrap">
          <button className="px-4 py-2 rounded-lg border border-border text-foreground hover:border-primary hover:bg-muted transition-all text-sm flex items-center gap-2">
            <Filter className="w-4 h-4" />
            Filters
          </button>
          <select className="px-4 py-2 rounded-lg border border-border bg-muted text-foreground text-sm hover:border-primary transition-all">
            <option>Job Type: All</option>
            <option>Full-time</option>
            <option>Contract</option>
            <option>Part-time</option>
          </select>
          <select className="px-4 py-2 rounded-lg border border-border bg-muted text-foreground text-sm hover:border-primary transition-all">
            <option>Salary: All</option>
            <option>$0 - $50K</option>
            <option>$50K - $100K</option>
            <option>$100K - $150K</option>
            <option>$150K+</option>
          </select>
          <select className="px-4 py-2 rounded-lg border border-border bg-muted text-foreground text-sm hover:border-primary transition-all">
            <option>Recently Posted</option>
            <option>Most Relevant</option>
            <option>Most Saved</option>
          </select>
        </div>
      </div>

      {/* Results Count */}
      <p className="text-sm text-muted-foreground">
        Showing <span className="font-bold text-foreground">{jobs.length}</span> jobs
      </p>

      {/* Job Listings */}
      <div className="space-y-4">
        {jobs.map((job) => (
          <div
            key={job.id}
            className="bg-card rounded-lg border border-border p-6 hover:border-primary transition-all cursor-pointer group"
          >
            {/* Job Header */}
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-foreground group-hover:text-primary transition-all">
                  {job.title}
                </h3>
                <p className="text-muted-foreground text-sm">{job.company}</p>
              </div>
              <button className="px-4 py-2 rounded-lg border border-border text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-all text-sm font-medium">
                Save
              </button>
            </div>

            {/* Job Description */}
            <p className="text-foreground text-sm mb-4">{job.description}</p>

            {/* Job Meta */}
            <div className="flex gap-6 text-sm text-muted-foreground mb-4">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4" />
                {job.location}
              </div>
              <div className="flex items-center gap-2">
                <Briefcase className="w-4 h-4" />
                {job.type}
              </div>
              <div className="flex items-center gap-2">
                <DollarSign className="w-4 h-4" />
                {job.salary}
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-4 h-4" />
                Posted 3 days ago
              </div>
            </div>

            {/* Tags */}
            <div className="flex gap-2 flex-wrap pt-4 border-t border-border">
              {job.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1 rounded-full bg-muted text-foreground text-xs font-medium hover:bg-primary hover:text-primary-foreground transition-all"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Apply Button */}
            <button className="mt-4 w-full px-4 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-all font-medium">
              Apply Now
            </button>
          </div>
        ))}
      </div>

      {/* Load More */}
      <div className="flex justify-center mt-8">
        <button className="px-8 py-3 rounded-lg border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all font-medium">
          Load More Jobs
        </button>
      </div>
    </div>
  );
}
