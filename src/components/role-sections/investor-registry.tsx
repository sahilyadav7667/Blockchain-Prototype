import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Progress } from "../ui/progress";
import { 
  TreePine, 
  MapPin, 
  Calendar, 
  TrendingUp,
  DollarSign,
  BarChart3,
  Search,
  Filter,
  Star,
  Shield,
  Users,
  Target
} from "lucide-react";

interface InvestmentProject {
  id: string;
  name: string;
  organization: string;
  location: string;
  totalFunding: number;
  raised: number;
  investors: number;
  expectedReturn: number;
  duration: number;
  riskLevel: 'low' | 'medium' | 'high';
  carbonCredits: number;
  biodiversityScore: number;
  stage: 'funding' | 'active' | 'harvesting' | 'completed';
  minInvestment: number;
  yourInvestment?: number;
}

const mockProjects: InvestmentProject[] = [
  {
    id: "1",
    name: "Kumbakonam Mangrove Restoration",
    organization: "Green Future Foundation",
    location: "Kumbakonam, Kerala",
    totalFunding: 2500000,
    raised: 1875000,
    investors: 23,
    expectedReturn: 12.5,
    duration: 5,
    riskLevel: 'low',
    carbonCredits: 15600,
    biodiversityScore: 94,
    stage: 'funding',
    minInvestment: 50000,
    yourInvestment: 150000
  },
  {
    id: "2",
    name: "Backwater Ecosystem Project",
    organization: "Coastal Restoration Initiative",
    location: "Alappuzha, Kerala",
    totalFunding: 1800000,
    raised: 1800000,
    investors: 31,
    expectedReturn: 10.2,
    duration: 4,
    riskLevel: 'medium',
    carbonCredits: 12400,
    biodiversityScore: 87,
    stage: 'active',
    minInvestment: 25000,
    yourInvestment: 75000
  },
  {
    id: "3",
    name: "Sustainable Fisheries Enhancement",
    organization: "Ocean Conservation Society",
    location: "Kollam, Kerala",
    totalFunding: 3200000,
    raised: 800000,
    investors: 12,
    expectedReturn: 15.8,
    duration: 6,
    riskLevel: 'high',
    carbonCredits: 22300,
    biodiversityScore: 91,
    stage: 'funding',
    minInvestment: 100000
  }
];

const investorStats = {
  totalInvested: 225000,
  activeInvestments: 2,
  expectedReturns: 27350,
  carbonCreditsOwned: 1847,
  portfolioValue: 248000
};

export function InvestorRegistry() {
  const [searchTerm, setSearchTerm] = useState("");
  const [stageFilter, setStageFilter] = useState("all");
  const [riskFilter, setRiskFilter] = useState("all");

  const getRiskBadge = (risk: string) => {
    const riskConfig = {
      low: { color: "bg-green-100 text-green-800", label: "Low Risk" },
      medium: { color: "bg-yellow-100 text-yellow-800", label: "Medium Risk" },
      high: { color: "bg-red-100 text-red-800", label: "High Risk" }
    };
    const config = riskConfig[risk as keyof typeof riskConfig];
    return (
      <Badge className={`${config.color} border-0`}>
        <Shield className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getStageBadge = (stage: string) => {
    const stageConfig = {
      funding: { color: "bg-blue-100 text-blue-800", label: "Funding" },
      active: { color: "bg-green-100 text-green-800", label: "Active" },
      harvesting: { color: "bg-purple-100 text-purple-800", label: "Harvesting" },
      completed: { color: "bg-gray-100 text-gray-800", label: "Completed" }
    };
    const config = stageConfig[stage as keyof typeof stageConfig];
    return (
      <Badge className={`${config.color} border-0`}>
        {config.label}
      </Badge>
    );
  };

  const filteredProjects = mockProjects.filter(project => {
    const matchesSearch = project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         project.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStage = stageFilter === "all" || project.stage === stageFilter;
    const matchesRisk = riskFilter === "all" || project.riskLevel === riskFilter;
    return matchesSearch && matchesStage && matchesRisk;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Investment Opportunities</h1>
          <p className="text-gray-600">Invest in sustainable coastal restoration projects with measurable returns</p>
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <DollarSign className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">₹{(investorStats.totalInvested / 1000).toFixed(0)}K</p>
              <p className="text-sm text-gray-600">Total Invested</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Target className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{investorStats.activeInvestments}</p>
              <p className="text-sm text-gray-600">Active Investments</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <TrendingUp className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">₹{(investorStats.expectedReturns / 1000).toFixed(0)}K</p>
              <p className="text-sm text-gray-600">Expected Returns</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <TreePine className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{investorStats.carbonCreditsOwned}</p>
              <p className="text-sm text-gray-600">Carbon Credits</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <BarChart3 className="h-8 w-8 text-orange-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">₹{(investorStats.portfolioValue / 1000).toFixed(0)}K</p>
              <p className="text-sm text-gray-600">Portfolio Value</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card className="glass-effect">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search investment opportunities..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={stageFilter} onValueChange={setStageFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Stages</SelectItem>
                <SelectItem value="funding">Funding</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="harvesting">Harvesting</SelectItem>
                <SelectItem value="completed">Completed</SelectItem>
              </SelectContent>
            </Select>
            <Select value={riskFilter} onValueChange={setRiskFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by risk" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Risk Levels</SelectItem>
                <SelectItem value="low">Low Risk</SelectItem>
                <SelectItem value="medium">Medium Risk</SelectItem>
                <SelectItem value="high">High Risk</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Investment Opportunities */}
      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="glass-effect card-hover">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                    {project.yourInvestment && (
                      <Badge className="bg-emerald-100 text-emerald-800 border-0">
                        <Star className="h-3 w-3 mr-1 fill-current" />
                        Invested
                      </Badge>
                    )}
                    {getStageBadge(project.stage)}
                    {getRiskBadge(project.riskLevel)}
                  </div>
                  <p className="text-gray-600 mb-3">{project.organization}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600 mb-4">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{project.investors} investors</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>{project.duration} years</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <DollarSign className="h-4 w-4" />
                      <span>Min: ₹{(project.minInvestment / 1000).toFixed(0)}K</span>
                    </div>
                  </div>

                  {/* Funding Progress */}
                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Funding Progress</span>
                      <span className="font-medium">₹{(project.raised / 1000).toFixed(0)}K / ₹{(project.totalFunding / 1000).toFixed(0)}K</span>
                    </div>
                    <Progress value={(project.raised / project.totalFunding) * 100} className="h-2" />
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="mb-2">
                    <p className="text-2xl font-bold text-green-600">{project.expectedReturn}%</p>
                    <p className="text-sm text-gray-600">Expected IRR</p>
                  </div>
                  {project.yourInvestment ? (
                    <div className="space-y-2">
                      <p className="text-sm text-gray-600">Your investment:</p>
                      <p className="text-lg font-semibold text-emerald-600">₹{(project.yourInvestment / 1000).toFixed(0)}K</p>
                      <Button size="sm" variant="outline">
                        View Details
                      </Button>
                    </div>
                  ) : (
                    <Button size="sm" className="btn-primary text-white">
                      Invest Now
                    </Button>
                  )}
                </div>
              </div>

              {/* Key Metrics */}
              <div className="grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-lg font-bold text-green-600">{project.carbonCredits.toLocaleString()}</p>
                  <p className="text-xs text-gray-600">Carbon Credits (CCT)</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-blue-600">{project.biodiversityScore}/100</p>
                  <p className="text-xs text-gray-600">Biodiversity Score</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-purple-600">{Math.round(project.expectedReturn * 100) / 100}x</p>
                  <p className="text-xs text-gray-600">Impact Multiplier</p>
                </div>
              </div>

              {/* Investment Benefits */}
              {project.yourInvestment && (
                <div className="mt-4 p-4 bg-emerald-50 rounded-lg">
                  <h4 className="font-semibold text-emerald-800 mb-2">Your Investment Benefits:</h4>
                  <div className="grid grid-cols-2 gap-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Expected Annual Return:</span>
                      <span className="font-medium">₹{Math.round(project.yourInvestment * project.expectedReturn / 100).toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Carbon Credits:</span>
                      <span className="font-medium">{Math.round(project.yourInvestment / project.totalFunding * project.carbonCredits)} CCT</span>
                    </div>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}