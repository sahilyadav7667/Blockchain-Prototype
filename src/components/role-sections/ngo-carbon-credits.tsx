import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Progress } from "../ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Coins, 
  TrendingUp, 
  TreePine, 
  Zap,
  CheckCircle,
  Clock,
  AlertTriangle,
  BarChart3,
  Download,
  Plus
} from "lucide-react";

interface CarbonCredit {
  id: string;
  projectName: string;
  creditsGenerated: number;
  creditsVerified: number;
  creditsPending: number;
  creditsTokenized: number;
  pricePerCredit: number;
  totalValue: number;
  verificationDate: string;
  status: 'generating' | 'verifying' | 'tokenizing' | 'trading';
}

const mockCredits: CarbonCredit[] = [
  {
    id: "1",
    projectName: "Vembanad Lake Mangrove Project",
    creditsGenerated: 1420,
    creditsVerified: 1350,
    creditsPending: 70,
    creditsTokenized: 1200,
    pricePerCredit: 850,
    totalValue: 1207500,
    verificationDate: "2024-08-15",
    status: 'trading'
  },
  {
    id: "2",
    projectName: "Backwater Restoration Initiative",
    creditsGenerated: 2156,
    creditsVerified: 2156,
    creditsPending: 0,
    creditsTokenized: 0,
    pricePerCredit: 920,
    totalValue: 1983520,
    verificationDate: "2024-09-01",
    status: 'tokenizing'
  }
];

export function NGOCarbonCredits() {
  const [selectedCredit, setSelectedCredit] = useState<CarbonCredit | null>(null);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      generating: { color: "bg-blue-100 text-blue-800", icon: TreePine, label: "Generating" },
      verifying: { color: "bg-yellow-100 text-yellow-800", icon: Clock, label: "Verifying" },
      tokenizing: { color: "bg-purple-100 text-purple-800", icon: Zap, label: "Tokenizing" },
      trading: { color: "bg-green-100 text-green-800", icon: TrendingUp, label: "Trading" }
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <Badge className={`${config.color} border-0`}>
        <config.icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const totalStats = mockCredits.reduce((acc, credit) => ({
    generated: acc.generated + credit.creditsGenerated,
    verified: acc.verified + credit.creditsVerified,
    tokenized: acc.tokenized + credit.creditsTokenized,
    value: acc.value + credit.totalValue
  }), { generated: 0, verified: 0, tokenized: 0, value: 0 });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Carbon Credit Management</h1>
          <p className="text-gray-600">Generate, verify, and tokenize carbon credits from your restoration projects</p>
        </div>
        <Button className="btn-primary text-white">
          <Plus className="h-4 w-4 mr-2" />
          Request Verification
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Credits Generated</p>
                <p className="text-2xl font-bold text-gray-900">{totalStats.generated.toLocaleString()}</p>
                <p className="text-xs text-green-600 font-medium">+340 this month</p>
              </div>
              <TreePine className="h-8 w-8 text-emerald-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Verified Credits</p>
                <p className="text-2xl font-bold text-gray-900">{totalStats.verified.toLocaleString()}</p>
                <p className="text-xs text-blue-600 font-medium">95% verification rate</p>
              </div>
              <CheckCircle className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Tokenized Credits</p>
                <p className="text-2xl font-bold text-gray-900">{totalStats.tokenized.toLocaleString()}</p>
                <p className="text-xs text-purple-600 font-medium">Ready for trading</p>
              </div>
              <Zap className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Value</p>
                <p className="text-2xl font-bold text-gray-900">₹{(totalStats.value / 100000).toFixed(1)}L</p>
                <p className="text-xs text-green-600 font-medium">Market value</p>
              </div>
              <Coins className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Credit Management Tabs */}
      <Tabs defaultValue="overview" className="w-full">
        <TabsList className="grid w-full grid-cols-3">
          <TabsTrigger value="overview">Overview</TabsTrigger>
          <TabsTrigger value="verification">Verification</TabsTrigger>
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
        </TabsList>

        <TabsContent value="overview" className="space-y-6">
          {/* Credit Cards */}
          <div className="space-y-4">
            {mockCredits.map((credit) => (
              <Card key={credit.id} className="glass-effect card-hover">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-3 mb-2">
                        <h3 className="text-xl font-semibold text-gray-900">{credit.projectName}</h3>
                        {getStatusBadge(credit.status)}
                      </div>
                      <p className="text-gray-600 mb-4">
                        Verified on {new Date(credit.verificationDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600">
                        ₹{(credit.totalValue / 100000).toFixed(1)}L
                      </p>
                      <p className="text-sm text-gray-600">Estimated Value</p>
                    </div>
                  </div>

                  {/* Credit Breakdown */}
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                    <div className="text-center p-3 bg-blue-50 rounded-lg">
                      <p className="text-2xl font-bold text-blue-600">{credit.creditsGenerated}</p>
                      <p className="text-sm text-gray-600">Generated</p>
                    </div>
                    <div className="text-center p-3 bg-green-50 rounded-lg">
                      <p className="text-2xl font-bold text-green-600">{credit.creditsVerified}</p>
                      <p className="text-sm text-gray-600">Verified</p>
                    </div>
                    <div className="text-center p-3 bg-purple-50 rounded-lg">
                      <p className="text-2xl font-bold text-purple-600">{credit.creditsTokenized}</p>
                      <p className="text-sm text-gray-600">Tokenized</p>
                    </div>
                    <div className="text-center p-3 bg-yellow-50 rounded-lg">
                      <p className="text-2xl font-bold text-yellow-600">₹{credit.pricePerCredit}</p>
                      <p className="text-sm text-gray-600">Per Credit</p>
                    </div>
                  </div>

                  {/* Progress Bars */}
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Verification Progress</span>
                        <span className="font-medium">
                          {Math.round((credit.creditsVerified / credit.creditsGenerated) * 100)}%
                        </span>
                      </div>
                      <Progress 
                        value={(credit.creditsVerified / credit.creditsGenerated) * 100} 
                        className="h-2" 
                      />
                    </div>

                    <div>
                      <div className="flex justify-between text-sm mb-2">
                        <span className="text-gray-600">Tokenization Progress</span>
                        <span className="font-medium">
                          {Math.round((credit.creditsTokenized / credit.creditsVerified) * 100)}%
                        </span>
                      </div>
                      <Progress 
                        value={(credit.creditsTokenized / credit.creditsVerified) * 100} 
                        className="h-2" 
                      />
                    </div>
                  </div>

                  {/* Action Buttons */}
                  <div className="flex justify-end space-x-2 mt-6">
                    <Button variant="outline" size="sm">
                      <Download className="h-4 w-4 mr-1" />
                      Export
                    </Button>
                    {credit.status === 'verifying' && (
                      <Button size="sm" className="bg-blue-600 hover:bg-blue-700 text-white">
                        <CheckCircle className="h-4 w-4 mr-1" />
                        Submit Evidence
                      </Button>
                    )}
                    {credit.status === 'tokenizing' && (
                      <Button size="sm" className="bg-purple-600 hover:bg-purple-700 text-white">
                        <Zap className="h-4 w-4 mr-1" />
                        Tokenize
                      </Button>
                    )}
                    {credit.status === 'trading' && (
                      <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                        <TrendingUp className="h-4 w-4 mr-1" />
                        List for Sale
                      </Button>
                    )}
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="verification" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <CheckCircle className="h-5 w-5 text-blue-500" />
                <span>Verification Process</span>
              </CardTitle>
              <CardDescription>
                Track the verification status of your carbon credits through our automated process
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-6">
                {/* Verification Steps */}
                <div className="space-y-4">
                  <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-green-800">Data Collection</h4>
                      <p className="text-sm text-green-700">Field data and satellite imagery collected</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-0">Completed</Badge>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-green-50 rounded-lg">
                    <CheckCircle className="h-6 w-6 text-green-600" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-green-800">Third-party Verification</h4>
                      <p className="text-sm text-green-700">Independent verification by certified auditors</p>
                    </div>
                    <Badge className="bg-green-100 text-green-800 border-0">Completed</Badge>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-yellow-50 rounded-lg">
                    <Clock className="h-6 w-6 text-yellow-600" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-yellow-800">Blockchain Registration</h4>
                      <p className="text-sm text-yellow-700">Registering verified credits on blockchain</p>
                    </div>
                    <Badge className="bg-yellow-100 text-yellow-800 border-0">In Progress</Badge>
                  </div>

                  <div className="flex items-center space-x-4 p-4 bg-gray-50 rounded-lg">
                    <Clock className="h-6 w-6 text-gray-400" />
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-600">Token Issuance</h4>
                      <p className="text-sm text-gray-500">Generate tradeable carbon credit tokens</p>
                    </div>
                    <Badge className="bg-gray-100 text-gray-600 border-0">Pending</Badge>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="marketplace" className="space-y-6">
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <BarChart3 className="h-5 w-5 text-purple-500" />
                <span>Carbon Credit Marketplace</span>
              </CardTitle>
              <CardDescription>
                Monitor market trends and manage your credit sales
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-emerald-50 rounded-lg">
                  <TrendingUp className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-emerald-600">₹920</p>
                  <p className="text-sm text-gray-600">Avg. Market Price</p>
                  <p className="text-xs text-emerald-600 font-medium">+12% from last month</p>
                </div>

                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <Coins className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-blue-600">1,200</p>
                  <p className="text-sm text-gray-600">Credits Available</p>
                  <p className="text-xs text-blue-600 font-medium">Ready for trading</p>
                </div>

                <div className="text-center p-6 bg-purple-50 rounded-lg">
                  <BarChart3 className="h-8 w-8 text-purple-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-purple-600">₹11.04L</p>
                  <p className="text-sm text-gray-600">Potential Revenue</p>
                  <p className="text-xs text-purple-600 font-medium">Based on current prices</p>
                </div>
              </div>

              <div className="mt-8 flex justify-center">
                <Button className="btn-primary text-white">
                  <TrendingUp className="h-4 w-4 mr-2" />
                  List Credits on Marketplace
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}