'use client';

import { Mail, Phone, MapPin, Edit2, Download } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="max-w-2xl mx-auto p-8 space-y-8">
      {/* Profile Header */}
      <div className="bg-card rounded-lg border border-border p-8">
        <div className="flex items-start justify-between mb-6">
          <div className="flex items-center gap-6">
            <div className="w-24 h-24 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-4xl font-bold">
              J
            </div>
            <div>
              <h1 className="text-3xl font-bold text-foreground">Julie Anderson</h1>
              <p className="text-muted-foreground">Senior Product Manager</p>
              <p className="text-sm text-muted-foreground mt-1">📍 San Francisco, CA</p>
            </div>
          </div>
          <button className="px-6 py-2 rounded-lg bg-primary text-primary-foreground hover:opacity-90 transition-all flex items-center gap-2">
            <Edit2 className="w-4 h-4" />
            Edit Profile
          </button>
        </div>

        <p className="text-foreground leading-relaxed">
          Passionate product manager with 8+ years of experience building world-class products. Specialized in SaaS, mobile apps, and marketplace platforms.
        </p>

        <div className="flex gap-6 mt-6 pt-6 border-t border-border">
          <div>
            <p className="text-sm text-muted-foreground">Email</p>
            <p className="text-foreground flex items-center gap-2 mt-1">
              <Mail className="w-4 h-4" />
              julie@example.com
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Phone</p>
            <p className="text-foreground flex items-center gap-2 mt-1">
              <Phone className="w-4 h-4" />
              +1 (555) 123-4567
            </p>
          </div>
          <div>
            <p className="text-sm text-muted-foreground">Location</p>
            <p className="text-foreground flex items-center gap-2 mt-1">
              <MapPin className="w-4 h-4" />
              San Francisco, CA
            </p>
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-xl font-bold text-foreground mb-4">Skills</h2>
        <div className="flex flex-wrap gap-2">
          {['Product Strategy', 'User Research', 'Data Analysis', 'Agile', 'Leadership', 'SaaS', 'Mobile', 'UX Design'].map(
            (skill) => (
              <span
                key={skill}
                className="px-4 py-2 rounded-lg bg-primary text-primary-foreground text-sm font-medium"
              >
                {skill}
              </span>
            ),
          )}
        </div>
      </div>

      {/* Experience */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-xl font-bold text-foreground mb-6">Experience</h2>
        <div className="space-y-6">
          {[
            {
              title: 'Senior Product Manager',
              company: 'TechCorp',
              period: '2021 - Present',
              description: 'Leading product strategy and development for enterprise SaaS platform',
            },
            {
              title: 'Product Manager',
              company: 'StartupXYZ',
              period: '2019 - 2021',
              description: 'Managed product roadmap for mobile marketplace app with 500K+ users',
            },
            {
              title: 'Associate Product Manager',
              company: 'TechGiant',
              period: '2017 - 2019',
              description: 'Supported product launches and conducted user research',
            },
          ].map((exp, i) => (
            <div key={i} className="pb-6 border-b border-border last:pb-0 last:border-b-0">
              <div className="flex items-start justify-between">
                <div>
                  <h3 className="font-bold text-foreground">{exp.title}</h3>
                  <p className="text-muted-foreground text-sm">{exp.company}</p>
                </div>
                <span className="text-xs text-muted-foreground">{exp.period}</span>
              </div>
              <p className="text-foreground text-sm mt-2">{exp.description}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Education */}
      <div className="bg-card rounded-lg border border-border p-6">
        <h2 className="text-xl font-bold text-foreground mb-6">Education</h2>
        <div className="space-y-4">
          {[
            {
              degree: 'MBA in Business Administration',
              school: 'Stanford University',
              year: '2017',
            },
            {
              degree: 'B.S. in Computer Science',
              school: 'UC Berkeley',
              year: '2015',
            },
          ].map((edu, i) => (
            <div key={i} className="pb-4 border-b border-border last:pb-0 last:border-b-0">
              <h3 className="font-bold text-foreground">{edu.degree}</h3>
              <p className="text-muted-foreground text-sm">{edu.school}</p>
              <p className="text-xs text-muted-foreground mt-1">{edu.year}</p>
            </div>
          ))}
        </div>
      </div>

      {/* Resume Download */}
      <button className="w-full px-6 py-3 rounded-lg border border-primary text-primary hover:bg-primary hover:text-primary-foreground transition-all flex items-center justify-center gap-2 font-medium">
        <Download className="w-4 h-4" />
        Download Resume
      </button>
    </div>
  );
}
