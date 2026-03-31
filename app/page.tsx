'use client';

import { useState } from 'react';

const ACCENT = 'hsl(45, 70%, 55%)';
const SYSTEM_PROMPT = `You are an expert volunteer management coordinator. Generate a volunteer shift schedule with skills matching and conflict detection based on the user's input.

Include ALL of the following in clean markdown:

# VOLUNTEER SHIFT SCHEDULE & SKILLS MATCHING PLAN

## Schedule Overview
Summary of the scheduling challenge and approach.

## Weekly Shift Schedule (Template)
A clear weekly schedule table:
| Day | Shift 1 | Shift 2 | Shift 3 | Notes |
(Hours: Morning, Afternoon, Evening for each day)

## Volunteer Roles & Requirements
Detailed table for each volunteer role:
| Role | Responsibilities | Skills Required | Time Commitment | Max Volunteers |

## Skills Inventory Matrix
A skills matching matrix:
| Volunteer Name | Skills | Availability | Assigned Role | Shift |

## Skills Matching Analysis
Analysis of how volunteer skills align with role requirements, including gap analysis and suggestions.

## Conflict Detection Report
Schedule conflicts and overlaps, including:
- Double-booked volunteers
- Coverage gaps
- Skill mismatches
- Recommended resolutions

## Coverage Gap Analysis
Where shifts are not covered and strategies to fill gaps.

## Volunteer Schedule Best Practices
Recommendations for:
- Shift length and structure
- Break requirements
- Rotation schedules
- Communication protocols
- No-show/absent protocols

## Recognition for Consistent Volunteers
Suggestions for acknowledging reliable volunteers.

Be realistic about volunteer capacity and burnout prevention.`;

export default function VolunteerSchedulerPage() {
  const [orgName, setOrgName] = useState('');
  const [roles, setRoles] = useState('');
  const [volunteers, setVolunteers] = useState('');
  const [shifts, setShifts] = useState('');
  const [output, setOutput] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setOutput('');
    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: `Organization: ${orgName}\nVolunteer Roles Needed: ${roles}\nAvailable Volunteers & Skills: ${volunteers}\nShifts Needed: ${shifts}\n\nGenerate a volunteer schedule with skills matching.`,
          systemPrompt: SYSTEM_PROMPT,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      setOutput(data.output);
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-900 via-gray-950 to-gray-900 text-white">
      <div className="border-b border-gray-800 bg-gray-900/80 backdrop-blur sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-6 py-4 flex items-center gap-3">
          <div className="w-10 h-10 rounded-lg flex items-center justify-center text-lg font-bold" style={{ background: ACCENT }}>📅</div>
          <div>
            <h1 className="font-bold text-lg">Volunteer Shift Scheduler & Skills Matcher</h1>
            <p className="text-xs text-gray-400">Smart Schedule Builder with Skills Matching</p>
          </div>
        </div>
      </div>
      <div className="max-w-5xl mx-auto px-6 py-10">
        <div className="mb-8">
          <h2 className="text-3xl font-bold mb-2">Build Your Volunteer Schedule</h2>
          <p className="text-gray-400">Describe volunteer roles, shifts needed, and volunteer skills — get a schedule with skills matching and conflict detection.</p>
        </div>
        <form onSubmit={handleGenerate} className="space-y-6 mb-10">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Organization Name</label>
            <input type="text" value={orgName} onChange={(e) => setOrgName(e.target.value)} placeholder="e.g. Community Food Bank"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Volunteer Roles Needed — List each role and requirements</label>
            <textarea value={roles} onChange={(e) => setRoles(e.target.value)} placeholder="e.g. Food Sorting (requires lifting 25lbs, 2hr shifts), Client Intake (requires bilingual Spanish, friendly demeanor), Delivery Driver (requires valid license, 3hr shifts)"
              rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Volunteers & Skills — List each volunteer and their skills/availability</label>
            <textarea value={volunteers} onChange={(e) => setVolunteers(e.target.value)} placeholder="e.g. Maria G. - bilingual Spanish/English, available Sat/Sun mornings; John T. - forklift certified, available Wed-Fri afternoons; Lisa M. - data entry, available Mon-Thu evenings..."
              rows={5} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-1">Shifts Needed — When do you need volunteers?</label>
            <textarea value={shifts} onChange={(e) => setShifts(e.target.value)} placeholder="e.g. Monday-Friday: 8am-12pm, 12pm-4pm, 4pm-8pm; Saturday-Sunday: 9am-1pm, 1pm-5pm. Need at least 3 volunteers per shift..."
              rows={4} className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 resize-none"
              style={{ '--tw-ring-color': ACCENT } as React.CSSProperties} required />
          </div>
          <button type="submit" disabled={loading}
            className="w-full md:w-auto px-8 py-3 rounded-lg font-semibold text-white transition-opacity hover:opacity-90 disabled:opacity-50 cursor-pointer"
            style={{ background: ACCENT }}>
            {loading ? 'Generating Schedule...' : 'Generate Volunteer Schedule'}
          </button>
          {error && <div className="bg-red-900/30 border border-red-700 rounded-lg px-4 py-3 text-red-300 text-sm">{error}</div>}
        </form>
        {output && (
          <div className="bg-gray-900 border border-gray-700 rounded-xl overflow-hidden">
            <div className="px-6 py-4 border-b border-gray-700 flex items-center justify-between">
              <h3 className="font-semibold text-white">Generated Volunteer Schedule</h3>
              <button onClick={() => navigator.clipboard.writeText(output)}
                className="text-xs px-3 py-1.5 rounded-md text-white" style={{ background: `${ACCENT}40` }}>Copy</button>
            </div>
            <div className="px-6 py-6">
              <pre className="whitespace-pre-wrap text-gray-300 text-sm font-mono leading-relaxed">{output}</pre>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
