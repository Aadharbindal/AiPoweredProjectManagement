import { useState } from 'react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { AlertTriangle, Shield, Zap, CheckCircle2, Code, Sparkles, GitPullRequest, Clock, TrendingUp } from 'lucide-react';
import { motion } from 'motion/react';

interface CodeIssue {
  severity: 'critical' | 'high' | 'medium' | 'low';
  category: 'security' | 'performance' | 'style' | 'best-practice';
  title: string;
  description: string;
  line: number;
  file: string;
  currentCode: string;
  suggestedFix: string;
  impact: string;
}

interface PullRequest {
  id: string;
  title: string;
  author: string;
  branch: string;
  filesChanged: number;
  linesAdded: number;
  linesRemoved: number;
  status: 'pending' | 'reviewed' | 'approved';
  aiScore: number;
  timestamp: string;
}

export function CodeReview() {
  const [selectedPR, setSelectedPR] = useState<string>('pr-1');
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const pullRequests: PullRequest[] = [
    {
      id: 'pr-1',
      title: 'Add Stripe payment integration',
      author: 'Mike Rodriguez',
      branch: 'feature/stripe-integration',
      filesChanged: 8,
      linesAdded: 324,
      linesRemoved: 12,
      status: 'pending',
      aiScore: 78,
      timestamp: '2 hours ago'
    },
    {
      id: 'pr-2',
      title: 'Optimize database queries',
      author: 'Sarah Chen',
      branch: 'perf/db-optimization',
      filesChanged: 5,
      linesAdded: 156,
      linesRemoved: 89,
      status: 'reviewed',
      aiScore: 92,
      timestamp: '5 hours ago'
    },
    {
      id: 'pr-3',
      title: 'Update user authentication flow',
      author: 'Priya Sharma',
      branch: 'security/auth-update',
      filesChanged: 12,
      linesAdded: 278,
      linesRemoved: 145,
      status: 'approved',
      aiScore: 95,
      timestamp: '1 day ago'
    }
  ];

  const codeIssues: CodeIssue[] = [
    {
      severity: 'critical',
      category: 'security',
      title: 'API Key Exposed in Client Code',
      description: 'Stripe secret key is hardcoded in the frontend code. This is a critical security vulnerability that could lead to unauthorized charges.',
      line: 23,
      file: 'src/components/Payment.tsx',
      currentCode: `const stripe = Stripe('sk_live_51H...');  // Secret key exposed!`,
      suggestedFix: `// Move to backend environment variable
// Backend (server.ts):
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

// Frontend (Payment.tsx):
const stripe = Stripe(process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY);`,
      impact: 'CRITICAL: Could result in financial fraud and data breach'
    },
    {
      severity: 'high',
      category: 'performance',
      title: 'Inefficient Database Query in Loop',
      description: 'N+1 query problem detected. You\'re making individual database calls inside a loop instead of batching them.',
      line: 45,
      file: 'src/services/orderService.ts',
      currentCode: `for (const orderId of orderIds) {
  const order = await db.orders.findById(orderId);  // N+1 problem
  orders.push(order);
}`,
      suggestedFix: `// Batch query - single database call
const orders = await db.orders.findMany({
  where: { id: { in: orderIds } }
});`,
      impact: 'HIGH: 10x slower performance, database overload with high traffic'
    },
    {
      severity: 'high',
      category: 'security',
      title: 'Missing Input Validation',
      description: 'User input is not validated before database query, creating SQL injection vulnerability.',
      line: 67,
      file: 'src/api/users.ts',
      currentCode: `const user = await db.query(\`SELECT * FROM users WHERE email = '\${email}'\`);`,
      suggestedFix: `// Use parameterized queries
const user = await db.users.findOne({
  where: { email: email }  // ORM handles sanitization
});

// Or with raw queries:
const user = await db.query(
  'SELECT * FROM users WHERE email = $1',
  [email]  // Parameterized
);`,
      impact: 'HIGH: SQL injection risk, potential data breach'
    },
    {
      severity: 'medium',
      category: 'best-practice',
      title: 'Missing Error Handling',
      description: 'Async function lacks try-catch block. Unhandled errors will crash the application.',
      line: 89,
      file: 'src/services/paymentService.ts',
      currentCode: `const processPayment = async (amount) => {
  const result = await stripe.charges.create({ amount });
  return result;
};`,
      suggestedFix: `const processPayment = async (amount) => {
  try {
    const result = await stripe.charges.create({ amount });
    return { success: true, data: result };
  } catch (error) {
    logger.error('Payment processing failed', error);
    return { success: false, error: error.message };
  }
};`,
      impact: 'MEDIUM: Application crashes on payment failures'
    },
    {
      severity: 'medium',
      category: 'performance',
      title: 'Large Payload Response',
      description: 'API endpoint returns entire user object including sensitive fields. This slows response time and exposes unnecessary data.',
      line: 112,
      file: 'src/api/profile.ts',
      currentCode: `return res.json(user);  // Returns all fields`,
      suggestedFix: `// Return only necessary fields
return res.json({
  id: user.id,
  name: user.name,
  email: user.email,
  avatar: user.avatar
  // Exclude: password, tokens, internal fields
});`,
      impact: 'MEDIUM: Slower response, potential data leak'
    },
    {
      severity: 'low',
      category: 'style',
      title: 'Inconsistent Variable Naming',
      description: 'Mix of camelCase and snake_case in the same file. Follow project conventions.',
      line: 134,
      file: 'src/utils/helpers.ts',
      currentCode: `const user_id = getUserId();
const userName = getUserName();  // Inconsistent`,
      suggestedFix: `const userId = getUserId();
const userName = getUserName();  // Consistent camelCase`,
      impact: 'LOW: Reduces code readability'
    }
  ];

  const handleAnalyzePR = async () => {
    setIsAnalyzing(true);
    await new Promise(resolve => setTimeout(resolve, 2000));
    setIsAnalyzing(false);
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'critical': return 'bg-red-100 text-red-700 border-red-300';
      case 'high': return 'bg-orange-100 text-orange-700 border-orange-300';
      case 'medium': return 'bg-yellow-100 text-yellow-700 border-yellow-300';
      case 'low': return 'bg-blue-100 text-blue-700 border-blue-300';
      default: return 'bg-gray-100 text-gray-700 border-gray-300';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'security': return Shield;
      case 'performance': return Zap;
      case 'style': return Code;
      case 'best-practice': return CheckCircle2;
      default: return AlertTriangle;
    }
  };

  const getScoreColor = (score: number) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const issuesBySeverity = {
    critical: codeIssues.filter(i => i.severity === 'critical').length,
    high: codeIssues.filter(i => i.severity === 'high').length,
    medium: codeIssues.filter(i => i.severity === 'medium').length,
    low: codeIssues.filter(i => i.severity === 'low').length
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2>AI Code Review</h2>
          <p className="text-muted-foreground">Automated security, performance, and quality analysis</p>
        </div>
        <Button onClick={handleAnalyzePR} disabled={isAnalyzing}>
          {isAnalyzing ? (
            <>
              <Sparkles className="mr-2 h-4 w-4 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <Sparkles className="mr-2 h-4 w-4" />
              Re-analyze PR
            </>
          )}
        </Button>
      </div>

      {/* Stats Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-red-600" />
              Critical Issues
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-red-600">{issuesBySeverity.critical}</div>
            <p className="text-xs text-muted-foreground mt-1">Must fix before merge</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Shield className="w-4 h-4 text-orange-600" />
              High Priority
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-orange-600">{issuesBySeverity.high}</div>
            <p className="text-xs text-muted-foreground mt-1">Security & performance</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Zap className="w-4 h-4 text-yellow-600" />
              Medium Priority
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-yellow-600">{issuesBySeverity.medium}</div>
            <p className="text-xs text-muted-foreground mt-1">Best practices</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardDescription className="flex items-center gap-2">
              <Code className="w-4 h-4 text-blue-600" />
              Low Priority
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="text-3xl text-blue-600">{issuesBySeverity.low}</div>
            <p className="text-xs text-muted-foreground mt-1">Code style</p>
          </CardContent>
        </Card>
      </div>

      {/* Pull Requests */}
      <Card>
        <CardHeader>
          <CardTitle>Recent Pull Requests</CardTitle>
          <CardDescription>AI pre-scanned for security and performance issues</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {pullRequests.map((pr) => (
            <button
              key={pr.id}
              onClick={() => setSelectedPR(pr.id)}
              className={`w-full p-4 border-2 rounded-lg text-left transition-all hover:shadow-md ${
                selectedPR === pr.id ? 'border-purple-500 bg-purple-50' : 'border-gray-200'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3 flex-1">
                  <GitPullRequest className={`w-5 h-5 mt-0.5 ${
                    pr.status === 'approved' ? 'text-green-600' :
                    pr.status === 'reviewed' ? 'text-yellow-600' : 'text-gray-600'
                  }`} />
                  <div className="flex-1">
                    <p>{pr.title}</p>
                    <div className="flex items-center gap-3 mt-1 text-xs text-muted-foreground">
                      <span>{pr.author}</span>
                      <span>•</span>
                      <span>{pr.filesChanged} files</span>
                      <span>•</span>
                      <span className="text-green-600">+{pr.linesAdded}</span>
                      <span className="text-red-600">-{pr.linesRemoved}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3" />
                        {pr.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <Badge variant={
                    pr.status === 'approved' ? 'default' :
                    pr.status === 'reviewed' ? 'secondary' : 'outline'
                  }>
                    {pr.status}
                  </Badge>
                  <div className="flex items-center gap-1">
                    <span className="text-xs text-muted-foreground">AI Score:</span>
                    <span className={`${getScoreColor(pr.aiScore)}`}>
                      {pr.aiScore}/100
                    </span>
                  </div>
                </div>
              </div>
            </button>
          ))}
        </CardContent>
      </Card>

      {/* Code Issues */}
      <Card>
        <CardHeader>
          <CardTitle>AI-Detected Issues</CardTitle>
          <CardDescription>Automated analysis with fix suggestions</CardDescription>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="all">
            <TabsList className="grid w-full grid-cols-5">
              <TabsTrigger value="all">All ({codeIssues.length})</TabsTrigger>
              <TabsTrigger value="critical">Critical ({issuesBySeverity.critical})</TabsTrigger>
              <TabsTrigger value="high">High ({issuesBySeverity.high})</TabsTrigger>
              <TabsTrigger value="medium">Medium ({issuesBySeverity.medium})</TabsTrigger>
              <TabsTrigger value="low">Low ({issuesBySeverity.low})</TabsTrigger>
            </TabsList>

            {['all', 'critical', 'high', 'medium', 'low'].map(tab => (
              <TabsContent key={tab} value={tab} className="space-y-4 mt-4">
                {codeIssues
                  .filter(issue => tab === 'all' || issue.severity === tab)
                  .map((issue, idx) => {
                    const CategoryIcon = getCategoryIcon(issue.category);
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                      >
                        <Card className="border-l-4 border-l-red-500">
                          <CardHeader className="pb-3">
                            <div className="flex items-start justify-between gap-4">
                              <div className="flex items-start gap-3 flex-1">
                                <div className={`p-2 rounded-lg border ${getSeverityColor(issue.severity)}`}>
                                  <CategoryIcon className="w-5 h-5" />
                                </div>
                                <div className="flex-1">
                                  <CardTitle className="text-base">{issue.title}</CardTitle>
                                  <div className="flex items-center gap-2 mt-1 text-xs text-muted-foreground">
                                    <Code className="w-3 h-3" />
                                    <span>{issue.file}:{issue.line}</span>
                                  </div>
                                </div>
                              </div>
                              <div className="flex flex-col gap-2 items-end">
                                <Badge className={getSeverityColor(issue.severity)}>
                                  {issue.severity.toUpperCase()}
                                </Badge>
                                <Badge variant="outline">
                                  {issue.category}
                                </Badge>
                              </div>
                            </div>
                          </CardHeader>
                          <CardContent className="space-y-4">
                            <p className="text-sm text-muted-foreground">{issue.description}</p>

                            <div className="space-y-2">
                              <p className="text-sm">Current Code:</p>
                              <div className="p-4 bg-gray-900 rounded-lg border border-red-300">
                                <pre className="text-sm text-red-400 font-mono whitespace-pre-wrap">
                                  {issue.currentCode}
                                </pre>
                              </div>
                            </div>

                            <div className="space-y-2">
                              <div className="flex items-center gap-2">
                                <Sparkles className="w-4 h-4 text-green-600" />
                                <p className="text-sm">AI Suggested Fix:</p>
                              </div>
                              <div className="p-4 bg-gray-900 rounded-lg border border-green-300">
                                <pre className="text-sm text-green-400 font-mono whitespace-pre-wrap">
                                  {issue.suggestedFix}
                                </pre>
                              </div>
                            </div>

                            <div className={`p-3 rounded-lg border ${
                              issue.severity === 'critical' ? 'bg-red-50 border-red-200' :
                              issue.severity === 'high' ? 'bg-orange-50 border-orange-200' :
                              'bg-yellow-50 border-yellow-200'
                            }`}>
                              <p className="text-sm">
                                <strong>Impact:</strong> {issue.impact}
                              </p>
                            </div>

                            <div className="flex gap-2">
                              <Button size="sm" variant="default">
                                <CheckCircle2 className="mr-2 h-3 w-3" />
                                Apply Fix
                              </Button>
                              <Button size="sm" variant="outline">
                                Ignore
                              </Button>
                              <Button size="sm" variant="ghost">
                                Learn More
                              </Button>
                            </div>
                          </CardContent>
                        </Card>
                      </motion.div>
                    );
                  })}
              </TabsContent>
            ))}
          </Tabs>
        </CardContent>
      </Card>

      {/* AI Review Stats */}
      <Card className="border-purple-200 bg-purple-50">
        <CardHeader>
          <div className="flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-purple-600" />
            <CardTitle className="text-base">Code Quality Trends</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-sm">AI has prevented 47 critical issues in the last 30 days</span>
            <Badge className="bg-green-100 text-green-700 border-green-300">
              +23% vs last month
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Average code review time reduced by 65%</span>
            <Badge className="bg-blue-100 text-blue-700 border-blue-300">
              Accelerated
            </Badge>
          </div>
          <div className="flex items-center justify-between">
            <span className="text-sm">Security vulnerabilities detected: 12 (all fixed)</span>
            <Badge className="bg-purple-100 text-purple-700 border-purple-300">
              Protected
            </Badge>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
