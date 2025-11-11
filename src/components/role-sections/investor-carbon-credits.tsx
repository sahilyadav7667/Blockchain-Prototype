import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { Progress } from "../ui/progress";
import { 
  Coins, 
  TrendingUp, 
  DollarSign, 
  BarChart3,
  PieChart,
  Search,
  Filter,
  Star,
  Activity,
  Target,
  Award
} from "lucide-react";

interface CarbonCreditInvestment {
  id: string;
  projectName: string;
  organization: string;
  location: string;
  totalSupply: number;
  availableSupply: number;
  currentPrice: number;
  priceChange: number;
  vintage: string;
  marketCap: number;
  volume24h: number;
  yield: number;
  riskScore: number;
  liquidityScore: number;
  category: 'nature-based' | 'technology' | 'renewable' | 'avoidance';
}

const mockInvestments: CarbonCreditInvestment[] = [
  {
    id: "1",
    projectName: "Kerala Mangrove Carbon Credits (KMCC)",
    organization: "Green Future Foundation",
    location: "Kerala, India",
    totalSupply: 125000,
    availableSupply: 47000,
    currentPrice: 920,
    priceChange: 12.5,
    vintage: "2024",
    marketCap: 115000000,
    volume24h: 2850000,
    yield: 14.2,
    riskScore: 85,
    liquidityScore: 92,
    category: 'nature-based'
  },
  {
    id: "2", 
    projectName: "Coastal Restoration Token (CRT)",
    organization: "EcoRestoration Initiative",
    location: "Tamil Nadu, India",
    totalSupply: 89000,
    availableSupply: 23000,
    currentPrice: 1150,
    priceChange: -3.2,
    vintage: "2024",
    marketCap: 102350000,
    volume24h: 1940000,
    yield: 16.8,
    riskScore: 78,
    liquidityScore: 88,
    category: 'nature-based'
  },
  {
    id: "3",
    projectName: "Renewable Energy Credits (REC-IN)",
    organization: "Clean Energy Solutions",
    location: "Maharashtra, India",
    totalSupply: 200000,
    availableSupply: 85000,
    currentPrice: 750,
    priceChange: 8.7,
    vintage: "2024",
    marketCap: 150000000,
    volume24h: 4200000,
    yield: 11.5,
    riskScore: 92,
    liquidityScore: 95,
    category: 'renewable'
  }
];

const portfolioStats = {
  totalValue: 3750000,
  totalCredits: 4250,
  averageYield: 14.8,
  portfolioChange: 7.2,
  realizedGains: 425000,
  unrealizedGains: 187500
};

export function InvestorCarbonCredits() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [sortBy, setSortBy] = useState("marketcap");

  const getCategoryBadge = (category: string) => {
    const categoryConfig = {
      'nature-based': { color: "bg-green-100 text-green-800", label: "Nature-Based" },
      'technology': { color: "bg-blue-100 text-blue-800", label: "Technology" },
      'renewable': { color: "bg-purple-100 text-purple-800", label: "Renewable" },
      'avoidance': { color: "bg-orange-100 text-orange-800", label: "Avoidance" }
    };
    const config = categoryConfig[category as keyof typeof categoryConfig];
    return (
      <Badge className={`${config.color} border-0`}>
        {config.label}
      </Badge>
    );
  };

  const getRiskBadge = (score: number) => {
    if (score >= 90) return <Badge className="bg-green-100 text-green-800 border-0">Low Risk</Badge>;
    if (score >= 75) return <Badge className="bg-yellow-100 text-yellow-800 border-0">Medium Risk</Badge>;
    return <Badge className="bg-red-100 text-red-800 border-0">High Risk</Badge>;
  };

  const filteredInvestments = mockInvestments.filter(investment => {
    const matchesSearch = investment.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         investment.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || investment.category === categoryFilter;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Carbon Credit Investments</h1>
          <p className="text-gray-600">Trade and invest in tokenized carbon credits with institutional-grade analytics</p>
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-4">
        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <DollarSign className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">₹{(portfolioStats.totalValue / 100000).toFixed(1)}L</p>
              <p className="text-sm text-gray-600">Portfolio Value</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Coins className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{portfolioStats.totalCredits.toLocaleString()}</p>
              <p className="text-sm text-gray-600">Total Credits</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{portfolioStats.averageYield}%</p>
              <p className="text-sm text-gray-600">Avg. Yield</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Activity className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">+{portfolioStats.portfolioChange}%</p>
              <p className="text-sm text-gray-600">24h Change</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Target className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">₹{(portfolioStats.realizedGains / 1000).toFixed(0)}K</p>
              <p className="text-sm text-gray-600">Realized P&L</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Award className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">₹{(portfolioStats.unrealizedGains / 1000).toFixed(0)}K</p>
              <p className="text-sm text-gray-600">Unrealized P&L</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="trading" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="trading">Trading</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="analytics">Analytics</TabsTrigger>
        </TabsList>

        <TabsContent value="trading" className="space-y-6">
          {/* Filters */}
          <Card className="glass-effect">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search carbon credit tokens..."
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                      className="pl-10"
                    />
                  </div>
                </div>
                <Select value={categoryFilter} onValueChange={setCategoryFilter}>
                  <SelectTrigger className="w-48">
                    <Filter className="h-4 w-4 mr-2" />
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="nature-based">Nature-Based</SelectItem>
                    <SelectItem value="technology">Technology</SelectItem>
                    <SelectItem value="renewable">Renewable</SelectItem>
                    <SelectItem value="avoidance">Avoidance</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="marketcap">Market Cap</SelectItem>
                    <SelectItem value="volume">Volume</SelectItem>
                    <SelectItem value="price">Price</SelectItem>
                    <SelectItem value="yield">Yield</SelectItem>
                    <SelectItem value="change">Price Change</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Trading Table */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-emerald-500" />
                <span>Carbon Credit Trading</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {filteredInvestments.map((investment) => (
                  <div key={investment.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h4 className="font-semibold text-gray-900">{investment.projectName}</h4>
                        {getCategoryBadge(investment.category)}
                        {getRiskBadge(investment.riskScore)}
                      </div>
                      <p className="text-sm text-gray-600">{investment.organization} • {investment.location}</p>
                      <p className="text-xs text-gray-500">Supply: {investment.availableSupply.toLocaleString()} / {investment.totalSupply.toLocaleString()}</p>
                    </div>

                    <div className="grid grid-cols-5 gap-8 text-right">
                      <div>
                        <p className="text-lg font-bold text-gray-900">₹{investment.currentPrice}</p>
                        <p className={`text-sm ${investment.priceChange > 0 ? 'text-green-600' : 'text-red-600'}`}>
                          {investment.priceChange > 0 ? '+' : ''}{investment.priceChange}%
                        </p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">₹{(investment.marketCap / 1000000).toFixed(1)}M</p>
                        <p className="text-xs text-gray-600">Market Cap</p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-gray-900">₹{(investment.volume24h / 1000000).toFixed(1)}M</p>
                        <p className="text-xs text-gray-600">24h Volume</p>
                      </div>

                      <div>
                        <p className="text-sm font-semibold text-green-600">{investment.yield}%</p>
                        <p className="text-xs text-gray-600">Yield</p>
                      </div>

                      <div className="flex space-x-2">
                        <Button size="sm" variant="outline">
                          Sell
                        </Button>
                        <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                          Buy
                        </Button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="portfolio" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <PieChart className="h-5 w-5 text-purple-500" />
                <span>Portfolio Allocation</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Portfolio Breakdown */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Holdings by Category</h3>
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                        <span className="text-sm">Nature-Based</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">62%</p>
                        <p className="text-xs text-gray-600">₹23.2L</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-purple-500 rounded-full"></div>
                        <span className="text-sm">Renewable</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">28%</p>
                        <p className="text-xs text-gray-600">₹10.5L</p>
                      </div>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                        <span className="text-sm">Technology</span>
                      </div>
                      <div className="text-right">
                        <p className="text-sm font-semibold">10%</p>
                        <p className="text-xs text-gray-600">₹3.8L</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Performance Metrics */}
                <div className="space-y-4">
                  <h3 className="font-semibold text-gray-900">Performance Metrics</h3>
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">30-day Return</span>
                      <span className="text-sm font-semibold text-green-600">+12.4%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">90-day Return</span>
                      <span className="text-sm font-semibold text-green-600">+28.7%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">YTD Return</span>
                      <span className="text-sm font-semibold text-green-600">+45.2%</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Sharpe Ratio</span>
                      <span className="text-sm font-semibold">2.34</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Max Drawdown</span>
                      <span className="text-sm font-semibold text-red-600">-8.4%</span>
                    </div>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Recent Trades */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle>Recent Transactions</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-green-800">BUY</p>
                    <p className="text-sm text-gray-600">KMCC • 150 credits</p>
                    <p className="text-xs text-gray-500">2 hours ago</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">₹1,38,000</p>
                    <p className="text-sm text-green-600">@ ₹920</p>
                  </div>
                </div>

                <div className="flex justify-between items-center p-3 bg-red-50 rounded-lg">
                  <div>
                    <p className="font-semibold text-red-800">SELL</p>
                    <p className="text-sm text-gray-600">CRT • 75 credits</p>
                    <p className="text-xs text-gray-500">1 day ago</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-gray-900">₹86,250</p>
                    <p className="text-sm text-red-600">@ ₹1,150</p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="analytics" className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Market Trends */}
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Market Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-64 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-emerald-500 mx-auto mb-4" />
                    <h3 className="text-lg font-semibold text-gray-700 mb-2">Interactive Charts</h3>
                    <p className="text-gray-600">Advanced trading analytics and market insights</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Risk Analysis */}
            <Card className="glass-effect">
              <CardHeader>
                <CardTitle>Risk Analysis</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Portfolio Risk Score</span>
                      <span className="font-medium">82/100</span>
                    </div>
                    <Progress value={82} className="h-2" />
                    <p className="text-xs text-green-600 mt-1">Low Risk</p>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Diversification</span>
                      <span className="font-medium">78/100</span>
                    </div>
                    <Progress value={78} className="h-2" />
                    <p className="text-xs text-blue-600 mt-1">Well Diversified</p>
                  </div>

                  <div>
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-gray-600">Liquidity Score</span>
                      <span className="font-medium">91/100</span>
                    </div>
                    <Progress value={91} className="h-2" />
                    <p className="text-xs text-green-600 mt-1">High Liquidity</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}