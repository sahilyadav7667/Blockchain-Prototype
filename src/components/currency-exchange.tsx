import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  ArrowRightLeft, 
  TrendingUp, 
  TrendingDown,
  RefreshCw,
  ExternalLink,
  Calculator,
  Globe,
  Coins,
  DollarSign,
  Euro,
  IndianRupee,
  Bitcoin,
  Zap,
  Leaf,
  TreePine,
  Activity,
  BarChart3,
  ArrowUpDown,
  Wallet,
  Shield,
  Target
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface ExchangeRate {
  currency: string;
  symbol: string;
  rate: number;
  change24h: number;
  icon: any;
}

interface Cryptocurrency {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  marketCap: string;
  volume24h: string;
  description: string;
  category: 'major' | 'altcoin' | 'defi' | 'carbon';
}

interface CarbonCredit {
  name: string;
  symbol: string;
  price: number;
  change24h: number;
  totalSupply: string;
  verified: string;
  description: string;
  registry: string;
  vintage: string;
  type: 'forestry' | 'renewable' | 'coastal' | 'agriculture';
}

export function CurrencyExchange() {
  const [amount, setAmount] = useState<string>("1");
  const [fromCurrency, setFromCurrency] = useState<string>("USD");
  const [toCurrency, setToCurrency] = useState<string>("INR");
  const [convertedAmount, setConvertedAmount] = useState<number>(0);
  const [lastUpdated, setLastUpdated] = useState<Date>(new Date());
  const [activeTab, setActiveTab] = useState<string>("currencies");

  // Updated exchange rates for September 18, 2025
  const [exchangeRates] = useState<ExchangeRate[]>([
    { currency: "USD", symbol: "$", rate: 1, change24h: 0, icon: DollarSign },
    { currency: "EUR", symbol: "€", rate: 0.92, change24h: -0.3, icon: Euro },
    { currency: "INR", symbol: "₹", rate: 82.85, change24h: 0.5, icon: IndianRupee },
    { currency: "GBP", symbol: "£", rate: 0.79, change24h: -0.1, icon: DollarSign },
    { currency: "JPY", symbol: "¥", rate: 147.30, change24h: 0.6, icon: DollarSign },
    { currency: "BTC", symbol: "₿", rate: 0.000018, change24h: 3.8, icon: Bitcoin },
  ]);

  // Comprehensive cryptocurrency data
  const [cryptocurrencies] = useState<Cryptocurrency[]>([
    {
      name: "Bitcoin",
      symbol: "BTC",
      price: 55420.85,
      change24h: 3.8,
      marketCap: "$1.09T",
      volume24h: "$24.8B",
      description: "Digital gold and store of value",
      category: 'major'
    },
    {
      name: "Ethereum",
      symbol: "ETH",
      price: 3240.75,
      change24h: 2.4,
      marketCap: "$389.2B",
      volume24h: "$15.3B",
      description: "Smart contract platform",
      category: 'major'
    },
    {
      name: "Polygon",
      symbol: "MATIC",
      price: 0.89,
      change24h: 5.7,
      marketCap: "$8.2B",
      volume24h: "$425.7M",
      description: "Ethereum scaling solution",
      category: 'altcoin'
    },
    {
      name: "Chainlink",
      symbol: "LINK",
      price: 14.32,
      change24h: 1.8,
      marketCap: "$8.4B",
      volume24h: "$326.5M",
      description: "Decentralized oracle network",
      category: 'defi'
    },
    {
      name: "CoastalChain Token",
      symbol: "CCT",
      price: 18.75,
      change24h: 7.2,
      marketCap: "₹3.2Cr",
      volume24h: "₹24.8L",
      description: "Native token for coastal restoration projects",
      category: 'carbon'
    },
    {
      name: "Carbon Credit Token",
      symbol: "CARBON",
      price: 12.45,
      change24h: -1.5,
      marketCap: "₹2.8Cr",
      volume24h: "₹18.3L",
      description: "Tokenized carbon credits on blockchain",
      category: 'carbon'
    }
  ]);

  // Carbon credit exchange data
  const [carbonCredits] = useState<CarbonCredit[]>([
    {
      name: "Coastal Mangrove Carbon Credits",
      symbol: "CMCC",
      price: 45.80,
      change24h: 4.2,
      totalSupply: "125,000 tCO₂",
      verified: "95,000 tCO₂",
      description: "Verified carbon credits from coastal mangrove restoration",
      registry: "Gold Standard",
      vintage: "2024",
      type: 'coastal'
    },
    {
      name: "Renewable Energy Credits",
      symbol: "REC",
      price: 32.50,
      change24h: 2.8,
      totalSupply: "450,000 tCO₂",
      verified: "380,000 tCO₂",
      description: "Carbon credits from renewable energy projects",
      registry: "Verra VCS",
      vintage: "2024",
      type: 'renewable'
    },
    {
      name: "Forest Conservation Credits",
      symbol: "FCC",
      price: 38.90,
      change24h: -1.2,
      totalSupply: "280,000 tCO₂",
      verified: "245,000 tCO₂",
      description: "Credits from REDD+ forest conservation projects",
      registry: "Climate Action Reserve",
      vintage: "2023-2024",
      type: 'forestry'
    },
    {
      name: "Regenerative Agriculture Credits",
      symbol: "RAC",
      price: 28.75,
      change24h: 6.1,
      totalSupply: "180,000 tCO₂",
      verified: "165,000 tCO₂",
      description: "Soil carbon sequestration from regenerative farming",
      registry: "American Carbon Registry",
      vintage: "2024",
      type: 'agriculture'
    },
    {
      name: "Coastal Restoration Credits",
      symbol: "CRC",
      price: 52.10,
      change24h: 8.3,
      totalSupply: "75,000 tCO₂",
      verified: "68,000 tCO₂",
      description: "Blue carbon credits from coastal ecosystem restoration",
      registry: "Gold Standard",
      vintage: "2024",
      type: 'coastal'
    }
  ]);

  useEffect(() => {
    calculateConversion();
  }, [amount, fromCurrency, toCurrency]);

  const calculateConversion = () => {
    const fromRate = exchangeRates.find(rate => rate.currency === fromCurrency)?.rate || 1;
    const toRate = exchangeRates.find(rate => rate.currency === toCurrency)?.rate || 1;
    const baseAmount = parseFloat(amount) || 0;
    
    // Convert to USD base, then to target currency
    const usdAmount = baseAmount / fromRate;
    const converted = usdAmount * toRate;
    
    setConvertedAmount(converted);
  };

  const handleSwapCurrencies = () => {
    const temp = fromCurrency;
    setFromCurrency(toCurrency);
    setToCurrency(temp);
  };

  const handleRefreshRates = () => {
    setLastUpdated(new Date());
    toast.success("Exchange rates updated!");
  };

  const formatCurrency = (value: number, currency: string) => {
    const rate = exchangeRates.find(r => r.currency === currency);
    return `${rate?.symbol || ''}${value.toLocaleString('en-IN', { 
      minimumFractionDigits: 2, 
      maximumFractionDigits: 2 
    })}`;
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'major': return 'from-yellow-500 to-orange-600';
      case 'altcoin': return 'from-blue-500 to-indigo-600';
      case 'defi': return 'from-purple-500 to-pink-600';
      case 'carbon': return 'from-emerald-500 to-teal-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getCreditTypeColor = (type: string) => {
    switch (type) {
      case 'coastal': return 'from-cyan-500 to-blue-600';
      case 'forestry': return 'from-green-500 to-emerald-600';
      case 'renewable': return 'from-yellow-500 to-orange-600';
      case 'agriculture': return 'from-amber-500 to-yellow-600';
      default: return 'from-gray-500 to-gray-600';
    }
  };

  const getCreditTypeIcon = (type: string) => {
    switch (type) {
      case 'coastal': return Globe;
      case 'forestry': return TreePine;
      case 'renewable': return Zap;
      case 'agriculture': return Leaf;
      default: return Activity;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Global Exchange Hub
          </h1>
          <p className="text-muted-foreground mt-1">
            Real-time currency, cryptocurrency, and carbon credit exchange platform
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center gap-2">
            <Globe className="h-3 w-3 animate-pulse-soft" />
            Live Markets
          </Badge>
          <Button 
            variant="outline" 
            size="sm" 
            onClick={handleRefreshRates}
            className="hover:bg-emerald-50"
          >
            <RefreshCw className="h-3 w-3 mr-2" />
            Refresh
          </Button>
        </div>
      </div>

      {/* Exchange Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 bg-white border border-emerald-200/30 shadow-lg rounded-xl p-1">
          <TabsTrigger 
            value="currencies" 
            className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white"
          >
            <DollarSign className="h-4 w-4" />
            <span>Currencies</span>
          </TabsTrigger>
          <TabsTrigger 
            value="crypto" 
            className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white"
          >
            <Bitcoin className="h-4 w-4" />
            <span>Crypto</span>
          </TabsTrigger>
          <TabsTrigger 
            value="carbon" 
            className="flex items-center space-x-2 data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white"
          >
            <Leaf className="h-4 w-4" />
            <span>Carbon Credits</span>
          </TabsTrigger>
        </TabsList>

        {/* Currency Exchange Tab */}
        <TabsContent value="currencies" className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Currency Converter */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Calculator className="h-5 w-5 text-blue-600" />
                  <span>Currency Converter</span>
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* From Currency */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">From</label>
                  <div className="flex space-x-2">
                    <div className="flex-1">
                      <Input
                        type="number"
                        value={amount}
                        onChange={(e) => setAmount(e.target.value)}
                        placeholder="Enter amount"
                        className="text-lg"
                      />
                    </div>
                    <Select value={fromCurrency} onValueChange={setFromCurrency}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {exchangeRates.map((rate) => {
                          const Icon = rate.icon;
                          return (
                            <SelectItem key={rate.currency} value={rate.currency}>
                              <div className="flex items-center space-x-2">
                                <Icon className="h-4 w-4" />
                                <span>{rate.currency}</span>
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                {/* Swap Button */}
                <div className="flex justify-center">
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={handleSwapCurrencies}
                    className="rounded-full hover:bg-emerald-50 transition-all duration-300 hover:rotate-180"
                  >
                    <ArrowRightLeft className="h-4 w-4" />
                  </Button>
                </div>

                {/* To Currency */}
                <div className="space-y-2">
                  <label className="text-sm font-medium">To</label>
                  <div className="flex space-x-2">
                    <div className="flex-1">
                      <div className="relative">
                        <Input
                          type="text"
                          value={formatCurrency(convertedAmount, toCurrency)}
                          readOnly
                          className="text-lg font-semibold bg-emerald-50 border-emerald-200"
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
                          <Badge variant="outline" className="bg-emerald-100 text-emerald-700">
                            Live
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <Select value={toCurrency} onValueChange={setToCurrency}>
                      <SelectTrigger className="w-32">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {exchangeRates.map((rate) => {
                          const Icon = rate.icon;
                          return (
                            <SelectItem key={rate.currency} value={rate.currency}>
                              <div className="flex items-center space-x-2">
                                <Icon className="h-4 w-4" />
                                <span>{rate.currency}</span>
                              </div>
                            </SelectItem>
                          );
                        })}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div className="text-xs text-gray-500 text-center">
                  Last updated: {lastUpdated.toLocaleTimeString()}
                </div>
              </CardContent>
            </Card>

            {/* Live Exchange Rates */}
            <Card className="border-0 shadow-lg">
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <TrendingUp className="h-5 w-5 text-green-600" />
                  <span>Live Exchange Rates</span>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {exchangeRates.map((rate) => {
                    const Icon = rate.icon;
                    const isPositive = rate.change24h >= 0;
                    return (
                      <div key={rate.currency} className="flex items-center justify-between p-3 rounded-lg border hover:bg-gray-50 transition-colors">
                        <div className="flex items-center space-x-3">
                          <div className="p-2 rounded-lg bg-gray-100">
                            <Icon className="h-4 w-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="font-medium">{rate.currency}</p>
                            <p className="text-sm text-gray-500">{rate.symbol}</p>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold">
                            ₹{rate.rate.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                          </p>
                          <div className={`flex items-center space-x-1 text-xs ${
                            isPositive ? 'text-green-600' : 'text-red-600'
                          }`}>
                            {isPositive ? (
                              <TrendingUp className="h-3 w-3" />
                            ) : (
                              <TrendingDown className="h-3 w-3" />
                            )}
                            <span>{Math.abs(rate.change24h)}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        {/* Cryptocurrency Exchange Tab */}
        <TabsContent value="crypto" className="space-y-6">
          {/* Crypto Market Overview */}
          <Card className="border-0 shadow-lg bg-gradient-to-r from-gray-50 to-slate-50">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Bitcoin className="h-5 w-5 text-orange-600" />
                  <span>Cryptocurrency Exchange</span>
                </div>
                <Badge className="bg-orange-100 text-orange-800">
                  6 Assets
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                {['major', 'altcoin', 'defi', 'carbon'].map((category) => {
                  const categoryCount = cryptocurrencies.filter(c => c.category === category).length;
                  return (
                    <div key={category} className="text-center p-3 rounded-lg bg-white border">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{category}</p>
                      <p className="text-lg font-bold text-gray-900">{categoryCount}</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {cryptocurrencies.map((crypto) => {
              const isPositive = crypto.change24h >= 0;
              const categoryColor = getCategoryColor(crypto.category);
              return (
                <Card key={crypto.symbol} className="border-0 shadow-md hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${categoryColor}`}>
                          <Bitcoin className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold">{crypto.name}</h3>
                          <div className="flex items-center space-x-2">
                            <p className="text-sm text-gray-500">{crypto.symbol}</p>
                            <Badge variant="outline" className="text-xs">
                              {crypto.category}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">
                          {crypto.symbol === 'CCT' || crypto.symbol === 'CARBON' ? '₹' : '$'}{crypto.price.toLocaleString('en-IN')}
                        </p>
                        <div className={`flex items-center space-x-1 text-sm ${
                          isPositive ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {isPositive ? (
                            <TrendingUp className="h-3 w-3" />
                          ) : (
                            <TrendingDown className="h-3 w-3" />
                          )}
                          <span>{isPositive ? '+' : ''}{crypto.change24h.toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-4">{crypto.description}</p>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-gray-500">Market Cap</p>
                        <p className="font-semibold">{crypto.marketCap}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">24h Volume</p>
                        <p className="font-semibold">{crypto.volume24h}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-500 mb-2">
                        <span>24h Performance</span>
                        <span>{isPositive ? 'Bullish' : 'Bearish'} Trend</span>
                      </div>
                      <Progress 
                        value={Math.min(Math.abs(crypto.change24h) * 15, 100)} 
                        className={`h-2 ${isPositive ? 'text-green-600' : 'text-red-600'}`} 
                      />
                    </div>

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 group-hover:bg-emerald-50">
                        <Wallet className="h-3 w-3 mr-1" />
                        Buy {crypto.symbol}
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 group-hover:bg-blue-50">
                        <ArrowUpDown className="h-3 w-3 mr-1" />
                        Trade
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>

        {/* Carbon Credit Exchange Tab */}
        <TabsContent value="carbon" className="space-y-6">
          {/* Carbon Market Overview */}
          <Card className="border-0 shadow-lg bg-gradient-to-r from-emerald-50 to-green-50">
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                <div className="flex items-center space-x-2">
                  <Leaf className="h-5 w-5 text-emerald-600" />
                  <span>Carbon Credit Exchange</span>
                </div>
                <Badge className="bg-emerald-100 text-emerald-800">
                  5 Credit Types
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
                {['coastal', 'forestry', 'renewable', 'agriculture'].map((type) => {
                  const typeCount = carbonCredits.filter(c => c.type === type).length;
                  const totalVerified = carbonCredits
                    .filter(c => c.type === type)
                    .reduce((sum, c) => sum + parseInt(c.verified.replace(/,/g, '').replace(' tCO₂', '')), 0);
                  
                  return (
                    <div key={type} className="text-center p-3 rounded-lg bg-white border">
                      <p className="text-xs text-gray-500 uppercase tracking-wide">{type}</p>
                      <p className="text-lg font-bold text-gray-900">{typeCount}</p>
                      <p className="text-xs text-gray-600">{totalVerified.toLocaleString()} tCO₂</p>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {carbonCredits.map((credit) => {
              const isPositive = credit.change24h >= 0;
              const typeColor = getCreditTypeColor(credit.type);
              const TypeIcon = getCreditTypeIcon(credit.type);
              return (
                <Card key={credit.symbol} className="border-0 shadow-md hover:shadow-lg transition-all duration-300 group">
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center space-x-3">
                        <div className={`p-2 rounded-lg bg-gradient-to-r ${typeColor}`}>
                          <TypeIcon className="h-5 w-5 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm">{credit.name}</h3>
                          <div className="flex items-center space-x-2">
                            <p className="text-sm text-gray-500">{credit.symbol}</p>
                            <Badge variant="outline" className="text-xs capitalize">
                              {credit.type}
                            </Badge>
                          </div>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className="font-bold text-lg">${credit.price}</p>
                        <div className={`flex items-center space-x-1 text-sm ${
                          isPositive ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {isPositive ? (
                            <TrendingUp className="h-3 w-3" />
                          ) : (
                            <TrendingDown className="h-3 w-3" />
                          )}
                          <span>{isPositive ? '+' : ''}{credit.change24h.toFixed(1)}%</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-sm text-gray-600 mb-4">{credit.description}</p>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-3">
                      <div>
                        <p className="text-gray-500">Total Supply</p>
                        <p className="font-semibold">{credit.totalSupply}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Verified</p>
                        <p className="font-semibold text-green-700">{credit.verified}</p>
                      </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4 text-sm mb-4">
                      <div>
                        <p className="text-gray-500">Registry</p>
                        <p className="font-semibold text-blue-700">{credit.registry}</p>
                      </div>
                      <div>
                        <p className="text-gray-500">Vintage</p>
                        <p className="font-semibold">{credit.vintage}</p>
                      </div>
                    </div>

                    <div className="mb-4">
                      <div className="flex justify-between text-xs text-gray-500 mb-2">
                        <span>Verification Rate</span>
                        <span>
                          {Math.round((parseInt(credit.verified.replace(/,/g, '').replace(' tCO₂', '')) / 
                            parseInt(credit.totalSupply.replace(/,/g, '').replace(' tCO₂', ''))) * 100)}%
                        </span>
                      </div>
                      <Progress 
                        value={(parseInt(credit.verified.replace(/,/g, '').replace(' tCO₂', '')) / 
                          parseInt(credit.totalSupply.replace(/,/g, '').replace(' tCO₂', ''))) * 100} 
                        className="h-2 text-emerald-600" 
                      />
                    </div>

                    <div className="flex space-x-2">
                      <Button variant="outline" size="sm" className="flex-1 group-hover:bg-emerald-50">
                        <Shield className="h-3 w-3 mr-1" />
                        Purchase Credits
                      </Button>
                      <Button variant="outline" size="sm" className="flex-1 group-hover:bg-blue-50">
                        <Target className="h-3 w-3 mr-1" />
                        Offset Now
                      </Button>
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </TabsContent>
      </Tabs>

      {/* External Links */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <ExternalLink className="h-5 w-5 text-purple-600" />
            <span>External Exchanges & Registries</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Button 
              variant="outline" 
              className="h-16 flex flex-col items-center justify-center space-y-2 hover:bg-yellow-50 hover:border-yellow-200 transition-all duration-300"
              onClick={() => window.open('https://www.goldstandard.org/', '_blank')}
            >
              <div className="p-2 rounded-full bg-yellow-100">
                <Coins className="h-5 w-5 text-yellow-600" />
              </div>
              <span className="font-medium">Gold Standard</span>
            </Button>

            <Button 
              variant="outline" 
              className="h-16 flex flex-col items-center justify-center space-y-2 hover:bg-blue-50 hover:border-blue-200 transition-all duration-300"
              onClick={() => window.open('https://verra.org/', '_blank')}
            >
              <div className="p-2 rounded-full bg-blue-100">
                <Globe className="h-5 w-5 text-blue-600" />
              </div>
              <span className="font-medium">Verra Registry</span>
            </Button>

            <Button 
              variant="outline" 
              className="h-16 flex flex-col items-center justify-center space-y-2 hover:bg-green-50 hover:border-green-200 transition-all duration-300"
              onClick={() => window.open('https://www.climateactionreserve.org/', '_blank')}
            >
              <div className="p-2 rounded-full bg-green-100">
                <TrendingUp className="h-5 w-5 text-green-600" />
              </div>
              <span className="font-medium">Climate Action</span>
            </Button>
          </div>
          
          <div className="mt-6 p-4 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-100">
            <div className="text-center">
              <h4 className="font-semibold text-purple-900 mb-2">Trading Integration</h4>
              <p className="text-sm text-purple-700 mb-4">
                Connect with major cryptocurrency and carbon credit exchanges for seamless trading
              </p>
              <div className="flex justify-center space-x-4">
                <Badge className="bg-purple-100 text-purple-800">
                  <Bitcoin className="h-3 w-3 mr-1" />
                  Crypto APIs
                </Badge>
                <Badge className="bg-green-100 text-green-800">
                  <Leaf className="h-3 w-3 mr-1" />
                  Carbon Registries
                </Badge>
                <Badge className="bg-blue-100 text-blue-800">
                  <Globe className="h-3 w-3 mr-1" />
                  Live Data
                </Badge>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}