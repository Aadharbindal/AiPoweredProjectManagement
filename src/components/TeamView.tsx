import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Avatar, AvatarFallback } from './ui/avatar';
import { CircularProgress } from './CircularProgress';
import { InteractiveSkill } from './InteractiveSkill';
import { TrendingUp, TrendingDown, Award, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface TeamMember {
  id: string;
  name: string;
  role: string;
  email: string;
  skills: { name: string; suitability: number }[];
  capacity: number;
  focusScore: number;
  activeTasks: number;
  completedThisWeek: number;
  performanceTrend: 'up' | 'down' | 'stable';
  recentAchievements: string[];
}

export function TeamView() {
  const teamMembers: TeamMember[] = [
    {
      id: '1',
      name: 'Sarah Chen',
      role: 'Frontend Lead',
      email: 'sarah.chen@company.com',
      skills: [
        { name: 'React', suitability: 92 },
        { name: 'TypeScript', suitability: 88 },
        { name: 'UI/UX', suitability: 85 },
        { name: 'Mobile', suitability: 78 }
      ],
      capacity: 85,
      focusScore: 7.5,
      activeTasks: 5,
      completedThisWeek: 8,
      performanceTrend: 'up',
      recentAchievements: ['Completed UI redesign ahead of schedule', 'Mentored 2 junior developers']
    },
    {
      id: '2',
      name: 'Mike Rodriguez',
      role: 'Backend Developer',
      email: 'mike.rodriguez@company.com',
      skills: [
        { name: 'Node.js', suitability: 95 },
        { name: 'PostgreSQL', suitability: 90 },
        { name: 'AWS', suitability: 82 },
        { name: 'API Design', suitability: 88 }
      ],
      capacity: 60,
      focusScore: 8.2,
      activeTasks: 4,
      completedThisWeek: 6,
      performanceTrend: 'up',
      recentAchievements: ['Optimized API response time by 40%']
    },
    {
      id: '3',
      name: 'Priya Sharma',
      role: 'Full Stack Developer',
      email: 'priya.sharma@company.com',
      skills: [
        { name: 'React', suitability: 85 },
        { name: 'Python', suitability: 92 },
        { name: 'Django', suitability: 88 },
        { name: 'Design Systems', suitability: 80 }
      ],
      capacity: 95,
      focusScore: 6.8,
      activeTasks: 6,
      completedThisWeek: 5,
      performanceTrend: 'stable',
      recentAchievements: ['Built reusable component library']
    },
    {
      id: '4',
      name: 'Alex Kim',
      role: 'DevOps Engineer',
      email: 'alex.kim@company.com',
      skills: [
        { name: 'Docker', suitability: 94 },
        { name: 'Kubernetes', suitability: 90 },
        { name: 'CI/CD', suitability: 96 },
        { name: 'Monitoring', suitability: 87 }
      ],
      capacity: 40,
      focusScore: 9.1,
      activeTasks: 3,
      completedThisWeek: 4,
      performanceTrend: 'up',
      recentAchievements: ['Reduced deployment time by 60%', 'Implemented zero-downtime deployments']
    },
    {
      id: '5',
      name: 'Emma Wilson',
      role: 'UX Designer',
      email: 'emma.wilson@company.com',
      skills: [
        { name: 'Figma', suitability: 96 },
        { name: 'User Research', suitability: 90 },
        { name: 'Prototyping', suitability: 88 },
        { name: 'Accessibility', suitability: 85 }
      ],
      capacity: 70,
      focusScore: 7.9,
      activeTasks: 4,
      completedThisWeek: 7,
      performanceTrend: 'up',
      recentAchievements: ['Conducted user testing with 50+ participants']
    },
    {
      id: '6',
      name: 'David Park',
      role: 'QA Engineer',
      email: 'david.park@company.com',
      skills: [
        { name: 'Test Automation', suitability: 93 },
        { name: 'Selenium', suitability: 89 },
        { name: 'Performance Testing', suitability: 86 },
        { name: 'Security', suitability: 81 }
      ],
      capacity: 55,
      focusScore: 8.5,
      activeTasks: 3,
      completedThisWeek: 9,
      performanceTrend: 'stable',
      recentAchievements: ['Achieved 95% test coverage', 'Found critical security vulnerability']
    }
  ];

  const getInitials = (name: string) => {
    return name.split(' ').map(n => n[0]).join('');
  };

  const getAvatarColor = (name: string) => {
    const colors = [
      'bg-gradient-to-br from-purple-400 to-pink-400',
      'bg-gradient-to-br from-blue-400 to-cyan-400',
      'bg-gradient-to-br from-green-400 to-emerald-400',
      'bg-gradient-to-br from-yellow-400 to-orange-400',
      'bg-gradient-to-br from-pink-400 to-rose-400',
      'bg-gradient-to-br from-indigo-400 to-purple-400'
    ];
    const index = name.charCodeAt(0) % colors.length;
    return colors[index];
  };

  const getCapacityStatus = (capacity: number) => {
    if (capacity >= 90) return { text: 'Overloaded', color: 'text-red-600' };
    if (capacity >= 70) return { text: 'High Load', color: 'text-yellow-600' };
    if (capacity >= 40) return { text: 'Optimal', color: 'text-green-600' };
    return { text: 'Available', color: 'text-blue-600' };
  };

  return (
    <div className="space-y-6">
      <div>
        <h2>Team Overview</h2>
        <p className="text-muted-foreground">Team capacity, skills, and AI-calculated focus scores</p>
      </div>

      {/* Team Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Team Members', value: teamMembers.length, sub: 'across 5 disciplines' },
          { 
            label: 'Avg Focus Score', 
            value: (teamMembers.reduce((acc, m) => acc + m.focusScore, 0) / teamMembers.length).toFixed(1),
            sub: '+0.3 from last week',
            highlight: true
          },
          { label: 'Tasks Completed', value: teamMembers.reduce((acc, m) => acc + m.completedThisWeek, 0), sub: 'this week' },
          { label: 'Avg Team Capacity', value: `${Math.round(teamMembers.reduce((acc, m) => acc + m.capacity, 0) / teamMembers.length)}%`, sub: 'High workload' }
        ].map((stat, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.1 }}
            whileHover={{ y: -4, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
          >
            <Card>
              <CardHeader className="pb-2">
                <CardDescription>{stat.label}</CardDescription>
              </CardHeader>
              <CardContent>
                <motion.div
                  className="text-3xl"
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: idx * 0.1 + 0.3, type: "spring" }}
                >
                  {stat.value}
                </motion.div>
                <p className={`text-xs mt-1 ${stat.highlight ? 'text-green-600' : 'text-muted-foreground'}`}>
                  {stat.sub}
                </p>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* Team Members Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {teamMembers.map((member, idx) => {
          const capacityStatus = getCapacityStatus(member.capacity);
          
          return (
            <motion.div
              key={member.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 + idx * 0.1 }}
              whileHover={{ scale: 1.02, boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)' }}
            >
              <Card className="transition-all">
                <CardHeader>
                  <div className="flex items-start gap-4">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: 0.6 + idx * 0.1, type: "spring" }}
                    >
                      <Avatar className={`w-16 h-16 ${getAvatarColor(member.name)}`}>
                        <AvatarFallback className="text-white text-xl">
                          {getInitials(member.name)}
                        </AvatarFallback>
                      </Avatar>
                    </motion.div>
                    <div className="flex-1">
                      <CardTitle>{member.name}</CardTitle>
                      <CardDescription>{member.role}</CardDescription>
                      <p className="text-xs text-muted-foreground mt-1">{member.email}</p>
                    </div>
                    <motion.div
                      animate={member.performanceTrend === 'up' ? { y: [-2, 0, -2] } : {}}
                      transition={{ duration: 2, repeat: Infinity }}
                    >
                      {member.performanceTrend === 'up' ? (
                        <TrendingUp className="w-5 h-5 text-green-500" />
                      ) : member.performanceTrend === 'down' ? (
                        <TrendingDown className="w-5 h-5 text-red-500" />
                      ) : null}
                    </motion.div>
                  </div>
                </CardHeader>
                
                <CardContent className="space-y-4">
                  {/* Skills with Interactive Tooltips */}
                  <div>
                    <p className="text-sm mb-2">Skills</p>
                    <div className="flex flex-wrap gap-1">
                      {member.skills.map((skill, skillIdx) => (
                        <InteractiveSkill
                          key={skillIdx}
                          skill={skill.name}
                          memberName={member.name.split(' ')[0]}
                          suitability={skill.suitability}
                        />
                      ))}
                    </div>
                  </div>

                  {/* Metrics with Circular Progress */}
                  <div className="grid grid-cols-3 gap-4 py-3 border-y">
                    <div className="flex flex-col items-center">
                      <CircularProgress
                        value={member.focusScore}
                        size={70}
                        strokeWidth={6}
                        label={`focus-${member.id}`}
                        showGlow={member.focusScore >= 8}
                      />
                      <p className="text-xs text-muted-foreground mt-2">Focus Score</p>
                    </div>
                    <div className="text-center border-x py-2">
                      <motion.p
                        className="text-2xl"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.8 + idx * 0.1, type: "spring" }}
                      >
                        {member.activeTasks}
                      </motion.p>
                      <p className="text-xs text-muted-foreground">Active Tasks</p>
                    </div>
                    <div className="text-center py-2">
                      <motion.p
                        className="text-2xl"
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        transition={{ delay: 0.9 + idx * 0.1, type: "spring" }}
                      >
                        {member.completedThisWeek}
                      </motion.p>
                      <p className="text-xs text-muted-foreground">Completed</p>
                    </div>
                  </div>

                  {/* Capacity */}
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-sm">
                      <span>Workload Capacity</span>
                      <motion.span
                        className={capacityStatus.color}
                        animate={member.capacity > 80 ? { 
                          opacity: [1, 0.6, 1],
                          scale: [1, 1.05, 1]
                        } : {}}
                        transition={member.capacity > 80 ? { 
                          duration: 1.5, 
                          repeat: Infinity 
                        } : {}}
                      >
                        {member.capacity}% • {capacityStatus.text}
                      </motion.span>
                    </div>
                    <Progress value={member.capacity} className="h-2" />
                    {member.capacity > 80 && (
                      <motion.p
                        className="text-xs text-yellow-600"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 + idx * 0.1 }}
                      >
                        ⚠️ AI suggests redistributing tasks to prevent burnout
                      </motion.p>
                    )}
                  </div>

                  {/* Recent Achievements */}
                  {member.recentAchievements.length > 0 && (
                    <div className="space-y-2">
                      <div className="flex items-center gap-2">
                        <Award className="w-4 h-4 text-purple-600" />
                        <p className="text-sm">Recent Achievements</p>
                      </div>
                      <div className="space-y-1.5">
                        {member.recentAchievements.map((achievement, achIdx) => (
                          <motion.div
                            key={achIdx}
                            className="flex items-start gap-2 text-xs text-muted-foreground"
                            initial={{ opacity: 0, x: -10 }}
                            animate={{ opacity: 1, x: 0 }}
                            transition={{ delay: 1.1 + idx * 0.1 + achIdx * 0.05 }}
                          >
                            <CheckCircle2 className="w-3 h-3 mt-0.5 flex-shrink-0 text-green-500" />
                            <span>{achievement}</span>
                          </motion.div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* AI Recommendation */}
                  {member.capacity < 60 && (
                    <motion.div
                      className="p-2 bg-blue-50 border border-blue-200 rounded text-xs"
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 1.2 + idx * 0.1 }}
                    >
                      <p className="text-blue-800">
                        💡 <strong>AI Suggestion:</strong> {member.name.split(' ')[0]} has {100 - member.capacity}% available capacity. 
                        Consider assigning high-priority tasks.
                      </p>
                    </motion.div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          );
        })}
      </div>

      {/* Skill Distribution */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>Team Skill Distribution</CardTitle>
            <CardDescription>Available expertise across the team</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-3">
              {[
                { skill: 'Frontend Development', count: 3, members: ['Sarah Chen', 'Priya Sharma', 'Emma Wilson'] },
                { skill: 'Backend Development', count: 2, members: ['Mike Rodriguez', 'Priya Sharma'] },
                { skill: 'DevOps & Infrastructure', count: 1, members: ['Alex Kim'] },
                { skill: 'Design & UX', count: 2, members: ['Emma Wilson', 'Priya Sharma'] },
                { skill: 'Testing & QA', count: 1, members: ['David Park'] }
              ].map((item, idx) => (
                <motion.div
                  key={idx}
                  className="flex items-center justify-between p-3 border rounded-lg hover:shadow-md transition-shadow"
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 1.6 + idx * 0.1 }}
                  whileHover={{ scale: 1.01 }}
                >
                  <div>
                    <p className="text-sm">{item.skill}</p>
                    <p className="text-xs text-muted-foreground">{item.members.join(', ')}</p>
                  </div>
                  <Badge variant="outline">{item.count} {item.count === 1 ? 'member' : 'members'}</Badge>
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      </motion.div>
    </div>
  );
}
