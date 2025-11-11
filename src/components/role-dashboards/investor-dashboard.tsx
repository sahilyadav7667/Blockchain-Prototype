import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  DollarSign, 
  TrendingUp, 
  Coins, 
  PieChart, 
  BarChart,
  ArrowUpRight,
  ArrowDownRight,
  Target,
  Leaf,
  Globe,
  Award
} from "lucide-react";

export function InvestorDashboard() {
  const [activeTab, setActiveTab] = useState("overview");

  const portfolioStats = [
    {
      title: "Portfolio Value",
      value: "$2.4M",
      change: "+15.2%",
      changeType: "positive",
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Carbon Credits Owned",
      value: "45,678 CCT",
      change: "+8.7%",
      changeType: "positive",
      icon: Coins,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Active Investments",
      value: "23",
      change: "+3",
      changeType: "positive",
      icon: PieChart,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Monthly Return",
      value: "12.8%",
      change: "+2.1%",
      changeType: "positive",
      icon: TrendingUp,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100"
    }
  ];

  const investments = [
    {
      id: "INV-001",
      project: "Sundarbans Mangrove Restoration",
      type: "Direct Investment",
      amount: "$150,000",
      credits: "8,500 CCT",
      roi: "18.5%",
      risk: "Low",
      status: "Active",
      performance: 92,
      carbonOffset: "850 tons CO₂"
    },
    {
      id: "INV-002",
      project: "Kerala Coastal Forest Fund",
      type: "Fund Investment",
      amount: "$200,000",
      credits: "12,000 CCT",
      roi: "15.2%",
      risk: "Medium",
      status: "Active",
      performance: 87,
      carbonOffset: "1,200 tons CO₂"
    },
    {
      id: "INV-003",
      project: "Tamil Nadu Marine Sanctuary",
      type: "Direct Investment",
      amount: "$100,000",
      credits: "5,500 CCT",
      roi: "22.1%",
      risk: "Medium",
      status: "Active",
      performance: 95,
      carbonOffset: "550 tons CO₂"
    }
  ];

  const marketData = [
    {
      project: "Mangrove Restoration Initiative",
      price: "$18.50",
      change: "+5.2%",
      volume: "2,450 CCT",
      marketCap: "$890K"
    },
    {
      project: "Coastal Forest Revival",
      price: "$16.80",
      change: "+3.1%",
      volume: "1,890 CCT",
      marketCap: "$654K"
    },
    {
      project: "Marine Biodiversity Project",
      price: "$21.20",
      change: "-2.1%",
      volume: "3,120 CCT",
      marketCap: "$1.2M"
    },
    {
      project: "Community Restoration Fund",
      price: "$14.90",
      change: "+7.8%",
      volume: "4,560 CCT",
      marketCap: "$723K"
    }
  ];

  const impactMetrics = [
    { label: "Total CO₂ Offset", value: "12,456 tons", icon: Globe, color: "text-green-600" },
    { label: "Trees Supported", value: "89,234", icon: Leaf, color: "text-emerald-600" },
    { label: "Communities Impacted", value: "45", icon: Target, color: "text-blue-600" },
    { label: "Hectares Restored", value: "2,847", icon: Award, color: "text-purple-600" }
  ];

  const getRiskColor = (risk: string) => {
    switch (risk) {
      case 'Low': return 'bg-green-100 text-green-800';
      case 'Medium': return 'bg-yellow-100 text-yellow-800';
      case 'High': return 'bg-red-100 text-red-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  const getChangeColor = (change: string) => {
    return change.startsWith('+') ? 'text-green-600' : 'text-red-600';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
            Investor Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your carbon credit investments and environmental impact
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center gap-2">
            <DollarSign className="h-3 w-3" />
            Premium Investor
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {portfolioStats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="flex items-center space-x-2 text-xs mt-1">
                {stat.changeType === 'positive' ? (
                  <ArrowUpRight className="h-3 w-3 text-green-600" />
                ) : (
                  <ArrowDownRight className="h-3 w-3 text-red-600" />
                )}
                <span className={stat.changeType === 'positive' ? 'text-green-600' : 'text-red-600'}>
                  {stat.change}
                </span>
                <span className="text-muted-foreground">vs last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid grid-cols-3 w-full max-w-md">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="portfolio">Portfolio</TabsTrigger>
          <TabsTrigger value="market">Market</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Investment Performance */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <BarChart className="h-5 w-5 text-emerald-600" />
                  <span>Top Performing Investments</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {investments.slice(0, 3).map((investment) => (
                    <div key={investment.id} className="flex items-center justify-between p-3 border rounded-lg">
                      <div>
                        <h4 className="font-medium text-gray-900">{investment.project}</h4>
                        <p className="text-sm text-gray-600">{investment.amount} • {investment.credits}</p>
                      </div>
                      <div className="text-right">
                        <div className="text-green-600 font-medium">+{investment.roi}</div>
                        <Badge className={getRiskColor(investment.risk)} variant="secondary">
                          {investment.risk} Risk
                        </Badge>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="h-5 w-5 text-blue-600" />
                  <span>Environmental Impact</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-2 gap-4">
                  {impactMetrics.map((metric, index) => (
                    <div key={index} className="text-center p-3 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
                      <metric.icon className={`h-5 w-5 ${metric.color} mx-auto mb-1`} />
                      <div className="text-lg font-bold text-gray-900">{metric.value}</div>
                      <p className="text-xs text-gray-600">{metric.label}</p>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="portfolio" className="space-y-6">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle>Investment Portfolio</CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Investment</TableHead>
                    <TableHead>Credits</TableHead>
                    <TableHead>ROI</TableHead>
                    <TableHead>Performance</TableHead>
                    <TableHead>Risk</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {investments.map((investment) => (
                    <TableRow key={investment.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{investment.project}</p>
                          <p className="text-sm text-muted-foreground">{investment.carbonOffset}</p>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge variant="outline">{investment.type}</Badge>
                      </TableCell>
                      <TableCell className="font-medium">{investment.amount}</TableCell>
                      <TableCell>{investment.credits}</TableCell>
                      <TableCell className="text-green-600 font-medium">+{investment.roi}</TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          <Progress value={investment.performance} className="h-2 w-16" />
                          <span className="text-sm">{investment.performance}%</span>
                        </div>
                      </TableCell>
                      <TableCell>
                        <Badge className={getRiskColor(investment.risk)} variant="secondary">
                          {investment.risk}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Badge className="bg-green-100 text-green-800">{investment.status}</Badge>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="market" className="space-y-6">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-purple-600" />
                <span>Carbon Credit Market</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Project</TableHead>
                    <TableHead>Price (CCT)</TableHead>
                    <TableHead>24h Change</TableHead>
                    <TableHead>Volume</TableHead>
                    <TableHead>Market Cap</TableHead>
                    <TableHead>Action</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {marketData.map((item, index) => (
                    <TableRow key={index}>
                      <TableCell className="font-medium">{item.project}</TableCell>
                      <TableCell className="font-mono">{item.price}</TableCell>
                      <TableCell className={getChangeColor(item.change)}>
                        {item.change}
                      </TableCell>
                      <TableCell>{item.volume}</TableCell>
                      <TableCell>{item.marketCap}</TableCell>
                      <TableCell>
                        <div className="flex space-x-2">
                          <Button size="sm" variant="outline">Buy</Button>
                          <Button size="sm" variant="outline">Sell</Button>
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* Quick Actions */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Quick Buy</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="text-center p-3 bg-green-50 rounded-lg">
                    <div className="text-xl font-bold text-green-700">$18.50</div>
                    <p className="text-sm text-green-600">Avg. Price/CCT</p>
                  </div>
                  <Button className="w-full bg-green-600 hover:bg-green-700">
                    Buy Carbon Credits
                  </Button>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Market Trends</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Market Growth</span>
                    <span className="text-green-600">+12.5%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Weekly Volume</span>
                    <span className="text-blue-600">45,890 CCT</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Active Projects</span>
                    <span className="text-purple-600">127</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-0 shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Watchlist</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Mangrove Fund</span>
                    <span className="text-green-600">+8.2%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Coastal Forest</span>
                    <span className="text-green-600">+5.1%</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span>Marine Project</span>
                    <span className="text-red-600">-2.1%</span>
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