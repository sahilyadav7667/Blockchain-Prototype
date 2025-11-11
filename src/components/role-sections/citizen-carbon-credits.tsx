import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  Coins, 
  TrendingUp, 
  TreePine, 
  ShoppingCart,
  Wallet,
  Award,
  Search,
  Filter,
  Leaf,
  Heart,
  Star
} from "lucide-react";

interface CarbonCredit {
  id: string;
  projectName: string;
  organization: string;
  location: string;
  pricePerCredit: number;
  availableCredits: number;
  impactScore: number;
  verified: boolean;
  category: 'mangrove' | 'forest' | 'renewable' | 'conservation';
  vintage: string;
  description: string;
}

const mockMarketplace: CarbonCredit[] = [
  {
    id: "1",
    projectName: "Kochi Mangrove Restoration",
    organization: "Green Future Foundation",
    location: "Kochi, Kerala",
    pricePerCredit: 850,
    availableCredits: 1200,
    impactScore: 94,
    verified: true,
    category: 'mangrove',
    vintage: "2024",
    description: "Restoring 25.5 hectares of mangrove ecosystem along Kochi coast"
  },
  {
    id: "2",
    projectName: "Backwater Conservation Initiative",
    organization: "EcoRestoration Initiative",
    location: "Alappuzha, Kerala",
    pricePerCredit: 920,
    availableCredits: 856,
    impactScore: 87,
    verified: true,
    category: 'conservation',
    vintage: "2024",
    description: "Comprehensive backwater ecosystem restoration and protection"
  },
  {
    id: "3",
    projectName: "Coastal Forest Regeneration",
    organization: "Coastal Community Group",
    location: "Kollam, Kerala",
    pricePerCredit: 780,
    availableCredits: 2340,
    impactScore: 91,
    verified: true,
    category: 'forest',
    vintage: "2024",
    description: "Native species reforestation along coastal belt"
  }
];

const userPortfolio = {
  totalCredits: 47,
  totalValue: 42650,
  offsetThisYear: 156,
  offsetTotal: 623,
  purchases: [
    {
      id: "1",
      projectName: "Kochi Mangrove Restoration",
      credits: 25,
      price: 850,
      purchaseDate: "2024-08-15",
      offset: 87
    },
    {
      id: "2", 
      projectName: "Backwater Conservation Initiative",
      credits: 22,
      price: 920,
      purchaseDate: "2024-07-20",
      offset: 69
    }
  ]
};

export function CitizenCarbonCredits() {
  const [searchTerm, setSearchTerm] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("all");
  const [priceFilter, setPriceFilter] = useState("all");

  const getCategoryBadge = (category: string) => {
    const categoryConfig = {
      mangrove: { color: "bg-teal-100 text-teal-800", label: "Mangrove", icon: Leaf },
      forest: { color: "bg-green-100 text-green-800", label: "Forest", icon: TreePine },
      renewable: { color: "bg-blue-100 text-blue-800", label: "Renewable", icon: TrendingUp },
      conservation: { color: "bg-purple-100 text-purple-800", label: "Conservation", icon: Heart }
    };
    const config = categoryConfig[category as keyof typeof categoryConfig];
    return (
      <Badge className={`${config.color} border-0`}>
        <config.icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const filteredCredits = mockMarketplace.filter(credit => {
    const matchesSearch = credit.projectName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         credit.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         credit.organization.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === "all" || credit.category === categoryFilter;
    const matchesPrice = priceFilter === "all" || 
                        (priceFilter === "low" && credit.pricePerCredit < 800) ||
                        (priceFilter === "medium" && credit.pricePerCredit >= 800 && credit.pricePerCredit < 900) ||
                        (priceFilter === "high" && credit.pricePerCredit >= 900);
    return matchesSearch && matchesCategory && matchesPrice;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Carbon Credits</h1>
          <p className="text-gray-600">Offset your carbon footprint by supporting local restoration projects</p>
        </div>
      </div>

      {/* Portfolio Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Wallet className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{userPortfolio.totalCredits}</p>
              <p className="text-sm text-gray-600">Credits Owned</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Coins className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">₹{(userPortfolio.totalValue / 1000).toFixed(0)}K</p>
              <p className="text-sm text-gray-600">Portfolio Value</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Leaf className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{userPortfolio.offsetThisYear}</p>
              <p className="text-sm text-gray-600">kg CO₂ This Year</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Award className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{userPortfolio.offsetTotal}</p>
              <p className="text-sm text-gray-600">Total CO₂ Offset</p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Tabs defaultValue="marketplace" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="marketplace">Marketplace</TabsTrigger>
          <TabsTrigger value="portfolio">My Portfolio</TabsTrigger>
        </TabsList>

        <TabsContent value="marketplace" className="space-y-6">
          {/* Filters */}
          <Card className="glass-effect">
            <CardContent className="p-4">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                    <Input
                      placeholder="Search carbon credits..."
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
                    <SelectItem value="mangrove">Mangrove</SelectItem>
                    <SelectItem value="forest">Forest</SelectItem>
                    <SelectItem value="renewable">Renewable</SelectItem>
                    <SelectItem value="conservation">Conservation</SelectItem>
                  </SelectContent>
                </Select>
                <Select value={priceFilter} onValueChange={setPriceFilter}>
                  <SelectTrigger className="w-48">
                    <SelectValue placeholder="Price Range" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Prices</SelectItem>
                    <SelectItem value="low">Under ₹800</SelectItem>
                    <SelectItem value="medium">₹800 - ₹900</SelectItem>
                    <SelectItem value="high">Above ₹900</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </CardContent>
          </Card>

          {/* Marketplace Listings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredCredits.map((credit) => (
              <Card key={credit.id} className="glass-effect card-hover">
                <CardContent className="p-6">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-2 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{credit.projectName}</h3>
                        {credit.verified && (
                          <Badge className="bg-green-100 text-green-800 border-0">
                            <Star className="h-3 w-3 mr-1 fill-current" />
                            Verified
                          </Badge>
                        )}
                      </div>
                      <p className="text-gray-600 text-sm mb-1">{credit.organization}</p>
                      <p className="text-gray-500 text-xs mb-3">{credit.location}</p>
                      
                      <div className="flex items-center space-x-2 mb-3">
                        {getCategoryBadge(credit.category)}
                        <Badge variant="outline" className="text-xs">
                          {credit.vintage} Vintage
                        </Badge>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-emerald-600">₹{credit.pricePerCredit}</p>
                      <p className="text-sm text-gray-600">per credit</p>
                    </div>
                  </div>

                  <p className="text-sm text-gray-600 mb-4">{credit.description}</p>

                  <div className="flex justify-between items-center mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Available Credits</p>
                      <p className="font-semibold">{credit.availableCredits.toLocaleString()}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Impact Score</p>
                      <p className="font-semibold text-green-600">{credit.impactScore}/100</p>
                    </div>
                  </div>

                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm" className="flex-1">
                      Learn More
                    </Button>
                    <Button size="sm" className="btn-primary text-white flex-1">
                      <ShoppingCart className="h-4 w-4 mr-1" />
                      Buy Credits
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </TabsContent>

        <TabsContent value="portfolio" className="space-y-6">
          {/* Portfolio Overview */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Wallet className="h-5 w-5 text-emerald-500" />
                <span>My Carbon Portfolio</span>
              </CardTitle>
              <CardDescription>
                Track your carbon credit investments and environmental impact
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center p-6 bg-emerald-50 rounded-lg">
                  <Coins className="h-8 w-8 text-emerald-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-emerald-600">₹{(userPortfolio.totalValue / 1000).toFixed(0)}K</p>
                  <p className="text-sm text-gray-600">Total Investment</p>
                </div>

                <div className="text-center p-6 bg-green-50 rounded-lg">
                  <Leaf className="h-8 w-8 text-green-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-green-600">{userPortfolio.offsetTotal}</p>
                  <p className="text-sm text-gray-600">kg CO₂ Offset</p>
                </div>

                <div className="text-center p-6 bg-blue-50 rounded-lg">
                  <TreePine className="h-8 w-8 text-blue-600 mx-auto mb-2" />
                  <p className="text-2xl font-bold text-blue-600">{Math.round(userPortfolio.offsetTotal / 22)}</p>
                  <p className="text-sm text-gray-600">Trees Equivalent</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Purchase History */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle>Purchase History</CardTitle>
              <CardDescription>Your carbon credit purchase transactions</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {userPortfolio.purchases.map((purchase) => (
                  <div key={purchase.id} className="flex justify-between items-center p-4 bg-gray-50 rounded-lg">
                    <div className="flex-1">
                      <h4 className="font-semibold text-gray-900">{purchase.projectName}</h4>
                      <p className="text-sm text-gray-600">
                        {purchase.credits} credits • ₹{purchase.price} each • {purchase.offset} kg CO₂
                      </p>
                      <p className="text-xs text-gray-500">
                        Purchased on {new Date(purchase.purchaseDate).toLocaleDateString()}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-semibold text-gray-900">₹{(purchase.credits * purchase.price).toLocaleString()}</p>
                      <Badge className="bg-green-100 text-green-800 border-0">
                        <Leaf className="h-3 w-3 mr-1" />
                        Active
                      </Badge>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Impact Summary */}
          <Card className="glass-effect">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Award className="h-5 w-5 text-purple-500" />
                <span>Environmental Impact</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="text-center">
                  <p className="text-lg font-bold text-blue-600">{Math.round(userPortfolio.offsetTotal / 365)}</p>
                  <p className="text-xs text-gray-600">Days of Driving Offset</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-green-600">{Math.round(userPortfolio.offsetTotal * 0.47)}</p>
                  <p className="text-xs text-gray-600">Gallons of Gas Saved</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-purple-600">{Math.round(userPortfolio.offsetTotal * 2.3)}</p>
                  <p className="text-xs text-gray-600">Miles of Forest Protected</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-orange-600">A+</p>
                  <p className="text-xs text-gray-600">Impact Grade</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}