import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Progress } from "./ui/progress";
import { Badge } from "./ui/badge";
import { 
  TrendingUp, 
  TrendingDown,
  RefreshCw,
  IndianRupee,
  Coins,
  Shield,
  Users,
  ShoppingCart,
  HandHeart,
  Calendar,
  ArrowUpRight,
  ArrowDownRight,
  PieChart,
  BarChart3,
  ExternalLink,
  Activity,
  Target,
  DollarSign,
  AlertTriangle,
  CheckCircle
} from "lucide-react";

interface RevenueItem {
  name: string;
  amount: number;
  percentage: number;
  color: string;
  icon: any;
  description: string;
  trend: 'up' | 'down' | 'stable';
  monthlyGrowth: number;
}

interface FinancialPeriodData {
  totalRevenue: number;
  totalProfit: number;
  totalLoss: number;
  netProfit: number;
  profitMargin: number;
  revenueStreams: RevenueItem[];
  operationalCosts: OperationalCost[];
  profitLossItems: ProfitLossItem[];
}

interface OperationalCost {
  name: string;
  amount: number;
  category: 'fixed' | 'variable' | 'one-time';
  icon: any;
  color: string;
}

interface ProfitLossItem {
  name: string;
  amount: number;
  type: 'profit' | 'loss';
  category: string;
  description: string;
  icon: any;
}

interface ExternalGrant {
  name: string;
  amount: number;
  source: string;
  status: string;
  date: string;
}

export function RevenueBreakdown() {
  const [timeframe, setTimeframe] = useState<'month' | 'quarter' | 'year'>('month');

  // Financial data for different periods
  const getFinancialData = (period: 'month' | 'quarter' | 'year'): FinancialPeriodData => {
    const baseData = {
      month: {
        totalRevenue: 285420,
        revenueMultiplier: 1,
        costMultiplier: 1,
      },
      quarter: {
        totalRevenue: 742350,
        revenueMultiplier: 2.6,
        costMultiplier: 2.4,
      },
      year: {
        totalRevenue: 3125780,
        revenueMultiplier: 10.9,
        costMultiplier: 9.8,
      }
    };

    const current = baseData[period];
    
    const revenueStreams: RevenueItem[] = [
      {
        name: "Carbon Credit Transaction Fees",
        amount: Math.floor(current.totalRevenue * 0.38),
        percentage: 38,
        color: "from-emerald-500 to-green-600",
        icon: Coins,
        description: "Commission from carbon credit marketplace transactions",
        trend: 'up',
        monthlyGrowth: period === 'month' ? 8.4 : period === 'quarter' ? 22.1 : 89.3
      },
      {
        name: "Verification & Compliance Services",
        amount: Math.floor(current.totalRevenue * 0.28),
        percentage: 28,
        color: "from-blue-500 to-indigo-600",
        icon: Shield,
        description: "Project verification and regulatory compliance",
        trend: 'up',
        monthlyGrowth: period === 'month' ? 6.2 : period === 'quarter' ? 18.7 : 74.5
      },
      {
        name: "Stakeholder Onboarding Fees",
        amount: Math.floor(current.totalRevenue * 0.18),
        percentage: 18,
        color: "from-purple-500 to-pink-600",
        icon: Users,
        description: "NGO, government, and investor onboarding services",
        trend: 'up',
        monthlyGrowth: period === 'month' ? 4.8 : period === 'quarter' ? 14.2 : 56.9
      },
      {
        name: "Premium Analytics & Insights",
        amount: Math.floor(current.totalRevenue * 0.12),
        percentage: 12,
        color: "from-orange-500 to-red-600",
        icon: BarChart3,
        description: "Advanced reporting and market intelligence",
        trend: 'up',
        monthlyGrowth: period === 'month' ? 12.1 : period === 'quarter' ? 34.6 : 145.2
      },
      {
        name: "API & Integration Services",
        amount: Math.floor(current.totalRevenue * 0.04),
        percentage: 4,
        color: "from-cyan-500 to-blue-600",
        icon: Activity,
        description: "Third-party integrations and API access",
        trend: 'stable',
        monthlyGrowth: period === 'month' ? 2.1 : period === 'quarter' ? 6.8 : 28.4
      }
    ];

    const operationalCosts: OperationalCost[] = [
      {
        name: "Infrastructure & Cloud Services",
        amount: Math.floor(45000 * current.costMultiplier),
        category: 'fixed',
        icon: Activity,
        color: "from-gray-500 to-gray-600"
      },
      {
        name: "Staff & Development",
        amount: Math.floor(120000 * current.costMultiplier),
        category: 'fixed',
        icon: Users,
        color: "from-red-500 to-red-600"
      },
      {
        name: "Marketing & Outreach",
        amount: Math.floor(28000 * current.costMultiplier),
        category: 'variable',
        icon: Target,
        color: "from-blue-500 to-blue-600"
      },
      {
        name: "Compliance & Legal",
        amount: Math.floor(15000 * current.costMultiplier),
        category: 'variable',
        icon: Shield,
        color: "from-yellow-500 to-yellow-600"
      },
      {
        name: "Research & Innovation",
        amount: Math.floor(22000 * current.costMultiplier),
        category: 'variable',
        icon: TrendingUp,
        color: "from-purple-500 to-purple-600"
      }
    ];

    const totalCosts = operationalCosts.reduce((sum, cost) => sum + cost.amount, 0);

    const profitLossItems: ProfitLossItem[] = [
      {
        name: "Carbon Market Expansion",
        amount: Math.floor(35000 * current.revenueMultiplier),
        type: 'profit',
        category: 'Market Growth',
        description: "Increased demand for carbon credits",
        icon: TrendingUp
      },
      {
        name: "Government Partnership Revenue",
        amount: Math.floor(28000 * current.revenueMultiplier),
        type: 'profit',
        category: 'Partnerships',
        description: "New government collaboration deals",
        icon: HandHeart
      },
      {
        name: "International Expansion",
        amount: Math.floor(18000 * current.revenueMultiplier),
        type: 'profit',
        category: 'Expansion',
        description: "Entry into Southeast Asian markets",
        icon: Activity
      },
      {
        name: "Technology Infrastructure Upgrade",
        amount: Math.floor(12000 * current.costMultiplier),
        type: 'loss',
        category: 'Infrastructure',
        description: "Blockchain network scaling costs",
        icon: AlertTriangle
      },
      {
        name: "Regulatory Compliance Costs",
        amount: Math.floor(8000 * current.costMultiplier),
        type: 'loss',
        category: 'Compliance',
        description: "New environmental regulation requirements",
        icon: Shield
      }
    ];

    const totalProfitGains = profitLossItems
      .filter(item => item.type === 'profit')
      .reduce((sum, item) => sum + item.amount, 0);
    
    const totalLosses = profitLossItems
      .filter(item => item.type === 'loss')
      .reduce((sum, item) => sum + item.amount, 0) + totalCosts;

    const netProfit = current.totalRevenue + totalProfitGains - totalLosses;
    const profitMargin = (netProfit / current.totalRevenue) * 100;

    return {
      totalRevenue: current.totalRevenue,
      totalProfit: current.totalRevenue + totalProfitGains,
      totalLoss: totalLosses,
      netProfit,
      profitMargin,
      revenueStreams,
      operationalCosts,
      profitLossItems
    };
  };

  const financialData = getFinancialData(timeframe);

  const externalGrants: ExternalGrant[] = [
    {
      name: "Green Climate Fund",
      amount: 450000,
      source: "International Climate Finance",
      status: "Active",
      date: "2025-Q1"
    },
    {
      name: "Ministry of Environment Grant",
      amount: 280000,
      source: "Government of India",
      status: "Approved",
      date: "2025-Q2"
    },
    {
      name: "UN Climate Action Grant",
      amount: 180000,
      source: "United Nations",
      status: "Active",
      date: "2025-Q2"
    },
    {
      name: "World Bank Climate Innovation",
      amount: 320000,
      source: "World Bank Group",
      status: "Approved",
      date: "2025-Q3"
    }
  ];

  const totalGrants = externalGrants
    .filter(grant => grant.status === 'Active' || grant.status === 'Approved')
    .reduce((sum, grant) => sum + grant.amount, 0);

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Active': return 'bg-green-100 text-green-800';
      case 'Approved': return 'bg-blue-100 text-blue-800';
      case 'Pending': return 'bg-yellow-100 text-yellow-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const formatCurrency = (amount: number) => {
    return `₹${amount.toLocaleString('en-IN')}`;
  };

  const getPeriodLabel = () => {
    switch (timeframe) {
      case 'month': return 'This Month';
      case 'quarter': return 'This Quarter';
      case 'year': return 'This Year';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Revenue Analytics Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Comprehensive financial analysis with profit/loss breakdown and revenue streams
          </p>
        </div>
        
        <div className="flex items-center space-x-3">
          <div className="flex bg-gray-100 rounded-lg p-1">
            {(['month', 'quarter', 'year'] as const).map((period) => (
              <Button
                key={period}
                variant={timeframe === period ? "default" : "ghost"}
                size="sm"
                onClick={() => setTimeframe(period)}
                className={`text-xs ${timeframe === period ? 'bg-white shadow-sm' : ''}`}
              >
                {period.charAt(0).toUpperCase() + period.slice(1)}
              </Button>
            ))}
          </div>
          
          <Button 
            variant="outline" 
            size="sm" 
            className="hover:bg-emerald-50"
            onClick={() => window.open('https://cub-sharp-46148122.figma.site/', '_blank')}
          >
            <ExternalLink className="h-3 w-3 mr-2" />
            Web App
          </Button>
          
          <Button variant="outline" size="sm" className="hover:bg-emerald-50">
            <RefreshCw className="h-3 w-3 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Key Metrics Overview */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="border-0 shadow-md bg-gradient-to-br from-emerald-50 to-green-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-emerald-700">Total Revenue</p>
                <p className="text-2xl font-bold text-emerald-900">{formatCurrency(financialData.totalRevenue)}</p>
              </div>
              <div className="p-3 bg-emerald-500 rounded-full">
                <DollarSign className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm">
              <TrendingUp className="h-4 w-4 text-emerald-600 mr-1" />
              <span className="text-emerald-600">+15.2% vs last {timeframe}</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-gradient-to-br from-blue-50 to-indigo-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-blue-700">Net Profit</p>
                <p className="text-2xl font-bold text-blue-900">{formatCurrency(financialData.netProfit)}</p>
              </div>
              <div className="p-3 bg-blue-500 rounded-full">
                <TrendingUp className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm">
              <CheckCircle className="h-4 w-4 text-blue-600 mr-1" />
              <span className="text-blue-600">{financialData.profitMargin.toFixed(1)}% margin</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-gradient-to-br from-orange-50 to-red-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-orange-700">Total Costs</p>
                <p className="text-2xl font-bold text-orange-900">{formatCurrency(financialData.totalLoss)}</p>
              </div>
              <div className="p-3 bg-orange-500 rounded-full">
                <TrendingDown className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm">
              <AlertTriangle className="h-4 w-4 text-orange-600 mr-1" />
              <span className="text-orange-600">+8.4% operational costs</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-0 shadow-md bg-gradient-to-br from-purple-50 to-pink-50">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-purple-700">External Grants</p>
                <p className="text-2xl font-bold text-purple-900">{formatCurrency(totalGrants)}</p>
              </div>
              <div className="p-3 bg-purple-500 rounded-full">
                <HandHeart className="h-6 w-6 text-white" />
              </div>
            </div>
            <div className="mt-2 flex items-center text-sm">
              <ArrowUpRight className="h-4 w-4 text-purple-600 mr-1" />
              <span className="text-purple-600">Supplementary funding</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Revenue Streams */}
      <Card className="border-0 shadow-lg">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <PieChart className="h-5 w-5 text-emerald-600" />
              <span>Revenue Streams - {getPeriodLabel()}</span>
            </div>
            <Badge className="bg-emerald-100 text-emerald-800">
              {financialData.revenueStreams.length} Active Streams
            </Badge>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {financialData.revenueStreams.map((stream) => {
              const Icon = stream.icon;
              const getTrendIcon = () => {
                if (stream.trend === 'up') return TrendingUp;
                if (stream.trend === 'down') return TrendingDown;
                return Activity;
              };
              const TrendIcon = getTrendIcon();
              
              return (
                <div key={stream.name} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center space-x-3">
                      <div className={`p-2 rounded-lg bg-gradient-to-r ${stream.color}`}>
                        <Icon className="h-4 w-4 text-white" />
                      </div>
                      <div>
                        <h3 className="font-semibold text-gray-900">{stream.name}</h3>
                        <p className="text-xs text-gray-500">{stream.description}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-lg font-bold text-gray-900">{formatCurrency(stream.amount)}</p>
                      <div className="flex items-center space-x-1">
                        <TrendIcon className={`h-3 w-3 ${stream.trend === 'up' ? 'text-green-600' : stream.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`} />
                        <span className={`text-xs font-medium ${stream.trend === 'up' ? 'text-green-600' : stream.trend === 'down' ? 'text-red-600' : 'text-gray-600'}`}>
                          {stream.monthlyGrowth > 0 ? '+' : ''}{stream.monthlyGrowth.toFixed(1)}%
                        </span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-2">
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>Revenue Contribution</span>
                      <span>{stream.percentage}%</span>
                    </div>
                    <Progress value={stream.percentage} className="h-2" />
                  </div>
                </div>
              );
            })}
          </div>
        </CardContent>
      </Card>

      {/* Profit/Loss Analysis */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profit Gains */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <ArrowUpRight className="h-5 w-5 text-green-600" />
              <span>Profit Gains</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {financialData.profitLossItems
                .filter(item => item.type === 'profit')
                .map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.name} className="flex items-center justify-between p-3 rounded-lg border border-green-100 bg-green-50/50">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-green-100">
                          <Icon className="h-4 w-4 text-green-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-green-700">+{formatCurrency(item.amount)}</p>
                        <Badge className="bg-green-100 text-green-800 text-xs">
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>

        {/* Losses & Costs */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <ArrowDownRight className="h-5 w-5 text-red-600" />
              <span>Operational Costs</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {financialData.operationalCosts.map((cost) => {
                const Icon = cost.icon;
                return (
                  <div key={cost.name} className="flex items-center justify-between p-3 rounded-lg border border-red-100 bg-red-50/50">
                    <div className="flex items-center space-x-3">
                      <div className="p-2 rounded-lg bg-red-100">
                        <Icon className="h-4 w-4 text-red-600" />
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{cost.name}</p>
                        <Badge className={`text-xs ${cost.category === 'fixed' ? 'bg-gray-100 text-gray-800' : 'bg-orange-100 text-orange-800'}`}>
                          {cost.category}
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-red-700">-{formatCurrency(cost.amount)}</p>
                    </div>
                  </div>
                );
              })}
              
              {financialData.profitLossItems
                .filter(item => item.type === 'loss')
                .map((item) => {
                  const Icon = item.icon;
                  return (
                    <div key={item.name} className="flex items-center justify-between p-3 rounded-lg border border-red-100 bg-red-50/50">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-red-100">
                          <Icon className="h-4 w-4 text-red-600" />
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">{item.name}</p>
                          <p className="text-sm text-gray-600">{item.description}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-red-700">-{formatCurrency(item.amount)}</p>
                        <Badge className="bg-red-100 text-red-800 text-xs">
                          {item.category}
                        </Badge>
                      </div>
                    </div>
                  );
                })}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* External Funding & Grants */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <HandHeart className="h-5 w-5 text-purple-600" />
              <span>External Grants & Funding</span>
            </div>
            <div className="text-right">
              <p className="text-2xl font-bold text-purple-700">{formatCurrency(totalGrants)}</p>
              <p className="text-xs text-gray-500">Total External Support</p>
            </div>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {externalGrants.map((grant) => (
              <div key={grant.name} className="border rounded-lg p-4 hover:shadow-md transition-all duration-300 group">
                <div className="flex items-start justify-between mb-3">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900 group-hover:text-purple-700 transition-colors">
                      {grant.name}
                    </h3>
                    <p className="text-sm text-gray-600">{grant.source}</p>
                  </div>
                  <Badge className={`${getStatusColor(grant.status)} border-0 text-xs`}>
                    {grant.status}
                  </Badge>
                </div>
                
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xl font-bold text-gray-900">
                      {formatCurrency(grant.amount)}
                    </span>
                    <div className="flex items-center text-xs text-gray-500">
                      <Calendar className="h-3 w-3 mr-1" />
                      {grant.date}
                    </div>
                  </div>
                  
                  {grant.status !== 'Pending' && (
                    <div className="pt-2 border-t border-gray-100">
                      <div className="flex items-center text-xs text-green-600">
                        <CheckCircle className="h-3 w-3 mr-1" />
                        <span>Supporting ecosystem development</span>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-medium text-purple-900">Total External Investment</p>
                <p className="text-sm text-purple-700">Supporting sustainable coastal restoration and blockchain innovation</p>
              </div>
              <div className="text-right">
                <p className="text-2xl font-bold text-purple-900">{formatCurrency(totalGrants)}</p>
                <p className="text-xs text-purple-600">Independent of platform revenue</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Financial Summary Dashboard */}
      <Card className="border-0 shadow-lg bg-gradient-to-br from-slate-50 to-gray-100">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <BarChart3 className="h-5 w-5 text-slate-600" />
            <span>Financial Performance Summary - {getPeriodLabel()}</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Revenue Overview */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-700">Revenue Streams</span>
                <Badge className="bg-emerald-100 text-emerald-800">
                  {financialData.revenueStreams.length} Active
                </Badge>
              </div>
              {financialData.revenueStreams.slice(0, 3).map((stream, index) => (
                <div key={stream.name} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{index + 1}. {stream.name.split(' ')[0]} {stream.name.split(' ')[1]}</span>
                  <span className="font-semibold text-gray-900">{stream.percentage}%</span>
                </div>
              ))}
            </div>

            {/* Cost Analysis */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-700">Major Costs</span>
                <Badge className="bg-red-100 text-red-800">
                  {financialData.operationalCosts.length} Categories
                </Badge>
              </div>
              {financialData.operationalCosts.slice(0, 3).map((cost, index) => (
                <div key={cost.name} className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">{index + 1}. {cost.name.split(' ')[0]} {cost.name.split(' ')[1]}</span>
                  <span className="font-semibold text-red-700">{formatCurrency(cost.amount)}</span>
                </div>
              ))}
            </div>

            {/* Profitability Metrics */}
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="font-medium text-slate-700">Key Metrics</span>
                <Badge className="bg-blue-100 text-blue-800">
                  Performance
                </Badge>
              </div>
              <div className="space-y-3">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Profit Margin</span>
                  <span className="font-semibold text-blue-700">{financialData.profitMargin.toFixed(1)}%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Revenue Growth</span>
                  <span className="font-semibold text-green-700">+15.2%</span>
                </div>
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-600">Cost Efficiency</span>
                  <span className="font-semibold text-orange-700">92.1%</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Summary */}
          <div className="mt-6 pt-6 border-t border-gray-200">
            <div className="flex items-center justify-center space-x-8 text-center">
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Profitable Operations</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Sustainable Growth</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                <span className="text-sm text-gray-600">External Support</span>
              </div>
              <div className="flex items-center space-x-2">
                <Activity className="h-4 w-4 text-slate-500" />
                <span className="text-sm text-gray-600">Real-time Updates</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}