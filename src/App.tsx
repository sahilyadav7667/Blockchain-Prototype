import { useState } from "react";
import { AuthProvider, useAuth } from "./components/auth-context";
import { AuthForms } from "./components/auth-forms";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./components/ui/tabs";
import { Button } from "./components/ui/button";
import { Badge } from "./components/ui/badge";
import { Avatar, AvatarFallback } from "./components/ui/avatar";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuSeparator, DropdownMenuTrigger } from "./components/ui/dropdown-menu";
import { AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent, AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger } from "./components/ui/alert-dialog";
import { ImageWithFallback } from "./components/figma/ImageWithFallback";

// Original components - keeping for backward compatibility
import { Dashboard } from "./components/dashboard";
import { StakeholderOnboarding } from "./components/stakeholder-onboarding";
import { DataIntegration } from "./components/data-integration";

// New components for enhanced features
import { FeedbackSystem } from "./components/feedback-system";
import { CurrencyExchange } from "./components/currency-exchange";
import { RevenueBreakdown } from "./components/revenue-breakdown";
import { ProfilePage } from "./components/profile-page";

// Role-based dashboards
import { GovernmentDashboard } from "./components/role-dashboards/government-dashboard";
import { CitizenDashboard } from "./components/role-dashboards/citizen-dashboard";
import { NGODashboard } from "./components/role-dashboards/ngo-dashboard";
import { InvestorDashboard } from "./components/role-dashboards/investor-dashboard";

// Role-specific section components
import { GovernmentRegistry } from "./components/role-sections/government-registry";
import { NGORegistry } from "./components/role-sections/ngo-registry";
import { CitizenRegistry } from "./components/role-sections/citizen-registry";
import { InvestorRegistry } from "./components/role-sections/investor-registry";

import { NGOCarbonCredits } from "./components/role-sections/ngo-carbon-credits";
import { CitizenCarbonCredits } from "./components/role-sections/citizen-carbon-credits";
import { InvestorCarbonCredits } from "./components/role-sections/investor-carbon-credits";

import { 
  LayoutDashboard, 
  TreePine, 
  Coins, 
  Users, 
  Database, 
  Shield,
  Globe,
  Leaf,
  User,
  LogOut,
  Settings,
  Bell,
  MessageSquare,
  ArrowRightLeft,
  TrendingUp
} from "lucide-react";

function MainApp() {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState("dashboard");

  const handleLogout = () => {
    console.log('Handling logout...'); // Debug log
    logout();
  };

  if (!user) {
    return <AuthForms />;
  }

  // Role-based navigation
  const getNavigationForRole = () => {
    const baseNavigation = [
      { id: "dashboard", label: "Dashboard", icon: LayoutDashboard },
    ];

    // Common tabs for all roles
    const commonTabs = [
      { id: "feedback", label: "Feedback", icon: MessageSquare },
      { id: "currency-exchange", label: "Exchange", icon: ArrowRightLeft },
      { id: "revenue", label: "Revenue", icon: TrendingUp }
    ];

    let roleSpecificTabs = [];

    switch (user.role) {
      case 'government':
        roleSpecificTabs = [
          { id: "registry", label: "Registry Management", icon: TreePine },
          { id: "stakeholders", label: "Stakeholder Hub", icon: Users },
          { id: "data-integration", label: "Data Systems", icon: Database }
        ];
        break;
      case 'ngo':
        roleSpecificTabs = [
          { id: "registry", label: "My Projects", icon: TreePine },
          { id: "carbon-credits", label: "Carbon Credits", icon: Coins },
          { id: "data-integration", label: "Project Data", icon: Database }
        ];
        break;
      case 'citizen':
        roleSpecificTabs = [
          { id: "registry", label: "Community Projects", icon: TreePine },
          { id: "carbon-credits", label: "Carbon Marketplace", icon: Coins }
        ];
        break;
      case 'investor':
        roleSpecificTabs = [
          { id: "carbon-credits", label: "Carbon Trading", icon: Coins },
          { id: "registry", label: "Investment Projects", icon: TreePine }
        ];
        break;
      default:
        break;
    }

    return [...baseNavigation, ...roleSpecificTabs, ...commonTabs];
  };

  const navigation = getNavigationForRole();

  const getRoleBadge = () => {
    const roleConfig = {
      government: { label: "Government", color: "bg-blue-100 text-blue-800", icon: Shield },
      citizen: { label: "Citizen", color: "bg-green-100 text-green-800", icon: User },
      ngo: { label: "NGO", color: "bg-purple-100 text-purple-800", icon: Users },
      investor: { label: "Investor", color: "bg-orange-100 text-orange-800", icon: Coins }
    };
    
    const config = roleConfig[user.role];
    return (
      <Badge className={`${config.color} border-0`}>
        <config.icon className="h-3 w-3 mr-1" />
        {config.label}
      </Badge>
    );
  };

  const getDashboardComponent = () => {
    switch (user.role) {
      case 'government':
        return <GovernmentDashboard />;
      case 'citizen':
        return <CitizenDashboard />;
      case 'ngo':
        return <NGODashboard />;
      case 'investor':
        return <InvestorDashboard />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b glass-effect sticky top-0 z-50 shadow-lg animate-fade-in">
        <div className="container mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="h-12 w-12 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-xl glow-effect floating-animation">
                  <Leaf className="h-7 w-7 text-white" />
                </div>
                <div>
                  <h1 className="text-2xl font-bold text-gradient">CoastalChain</h1>
                  <p className="text-xs text-gray-600 font-medium">Blockchain Registry</p>
                </div>
              </div>
            </div>
            
            <div className="flex items-center space-x-4">
              <Badge variant="outline" className="flex items-center gap-2 border-emerald-200 text-emerald-700 bg-emerald-50/50 hover:bg-emerald-50 transition-colors">
                <Globe className="h-3 w-3 animate-pulse-soft" />
                Live Network
              </Badge>
              
              <Button variant="ghost" size="sm" className="relative hover:bg-emerald-50 transition-all duration-300 group">
                <Bell className="h-4 w-4 group-hover:text-emerald-600 transition-colors" />
                <div className="absolute -top-1 -right-1 h-3 w-3 bg-gradient-to-r from-red-500 to-red-600 rounded-full animate-pulse"></div>
              </Button>

              {/* Quick Logout Button for easier access */}
              <AlertDialog>
                <AlertDialogTrigger asChild>
                  <Button 
                    variant="outline" 
                    size="sm" 
                    className="hidden md:flex items-center space-x-2 hover:bg-red-50 hover:border-red-200 hover:text-red-700 transition-all duration-300"
                  >
                    <LogOut className="h-3 w-3" />
                    <span>Logout</span>
                  </Button>
                </AlertDialogTrigger>
                <AlertDialogContent className="animate-scale-in">
                  <AlertDialogHeader>
                    <AlertDialogTitle className="flex items-center space-x-2">
                      <LogOut className="h-5 w-5 text-red-600" />
                      <span>Confirm Logout</span>
                    </AlertDialogTitle>
                    <AlertDialogDescription>
                      Are you sure you want to sign out of CoastalChain? You'll need to sign in again to access your dashboard.
                    </AlertDialogDescription>
                  </AlertDialogHeader>
                  <AlertDialogFooter>
                    <AlertDialogCancel>Cancel</AlertDialogCancel>
                    <AlertDialogAction 
                      onClick={handleLogout}
                      className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
                    >
                      Sign Out
                    </AlertDialogAction>
                  </AlertDialogFooter>
                </AlertDialogContent>
              </AlertDialog>

              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" className="flex items-center space-x-3 hover:bg-emerald-50 transition-all duration-300 p-2 rounded-lg group">
                    <Avatar className="h-10 w-10 ring-2 ring-emerald-500/20 group-hover:ring-emerald-500/40 transition-all">
                      <AvatarFallback className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold">
                        {user.name.charAt(0).toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <div className="text-left hidden md:block">
                      <p className="text-sm font-semibold text-gray-900 group-hover:text-emerald-700 transition-colors">{user.name}</p>
                      <p className="text-xs text-gray-600">{user.organization || user.role}</p>
                    </div>
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="w-64 glass-effect border-emerald-200/20 animate-scale-in">
                  <div className="px-4 py-3 bg-gradient-to-r from-emerald-50 to-teal-50">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-10 w-10">
                        <AvatarFallback className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white font-bold">
                          {user.name.charAt(0).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-gray-900">{user.name}</p>
                        <p className="text-xs text-gray-600">{user.email}</p>
                      </div>
                    </div>
                    <div className="mt-3">
                      {getRoleBadge()}
                    </div>
                  </div>
                  <DropdownMenuSeparator />
                  <DropdownMenuItem 
                    className="hover:bg-emerald-50 transition-colors focus-ring cursor-pointer"
                    onClick={() => setActiveTab("profile")}
                  >
                    <User className="h-4 w-4 mr-3 text-gray-600" />
                    <span className="font-medium">View Profile</span>
                  </DropdownMenuItem>
                  <DropdownMenuItem className="hover:bg-emerald-50 transition-colors focus-ring">
                    <Settings className="h-4 w-4 mr-3 text-gray-600" />
                    <span className="font-medium">Settings</span>
                  </DropdownMenuItem>
                  <AlertDialog>
                    <AlertDialogTrigger asChild>
                      <DropdownMenuItem 
                        onSelect={(e) => e.preventDefault()}
                        className="hover:bg-red-50 transition-colors focus-ring text-red-700 cursor-pointer"
                      >
                        <LogOut className="h-4 w-4 mr-3" />
                        <span className="font-medium">Sign Out</span>
                      </DropdownMenuItem>
                    </AlertDialogTrigger>
                    <AlertDialogContent className="animate-scale-in">
                      <AlertDialogHeader>
                        <AlertDialogTitle className="flex items-center space-x-2">
                          <LogOut className="h-5 w-5 text-red-600" />
                          <span>Confirm Logout</span>
                        </AlertDialogTitle>
                        <AlertDialogDescription>
                          Are you sure you want to sign out of CoastalChain? You'll need to sign in again to access your dashboard.
                        </AlertDialogDescription>
                      </AlertDialogHeader>
                      <AlertDialogFooter>
                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                        <AlertDialogAction 
                          onClick={handleLogout}
                          className="bg-red-600 hover:bg-red-700 focus:ring-red-500"
                        >
                          Sign Out
                        </AlertDialogAction>
                      </AlertDialogFooter>
                    </AlertDialogContent>
                  </AlertDialog>
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section - Only for non-dashboard tabs */}
      {activeTab !== "dashboard" && activeTab !== "profile" && (
        <div className="relative h-56 overflow-hidden animate-fade-in">
          <ImageWithFallback 
            src="https://images.unsplash.com/photo-1643276714790-9e30f89a5a9f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb2FzdGFsJTIwbWFuZ3JvdmUlMjBmb3Jlc3QlMjByZXN0b3JhdGlvbnxlbnwxfHx8fDE3NTcyNjE0MzB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Coastal mangrove restoration"
            className="w-full h-full object-cover scale-105 transition-transform duration-700 hover:scale-100"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-emerald-900/70 via-teal-800/50 to-emerald-900/70 flex items-center justify-center">
            <div className="text-center text-white animate-slide-up">
              <h1 className="text-4xl md:text-5xl font-bold mb-4 text-gradient bg-gradient-to-r from-white to-emerald-100 bg-clip-text text-transparent">
                Blockchain-Powered Coastal Restoration
              </h1>
              <p className="text-xl max-w-3xl mx-auto opacity-95 leading-relaxed">
                Immutable registry for plantation data, tokenized carbon credits, and transparent stakeholder management
              </p>
              <div className="mt-6 flex justify-center">
                <div className="flex items-center space-x-6 text-sm opacity-80">
                  <div className="flex items-center space-x-2">
                    <TreePine className="h-4 w-4" />
                    <span>12,847 Trees</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Coins className="h-4 w-4" />
                    <span>89,234 CCT</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Users className="h-4 w-4" />
                    <span>156 Partners</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="container mx-auto px-6 py-8">
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className={`grid w-full max-w-5xl mx-auto mb-8 glass-effect border-emerald-200/30 shadow-lg rounded-xl p-2 animate-scale-in ${
            navigation.length <= 3 ? 'grid-cols-3' : 
            navigation.length <= 4 ? 'grid-cols-4' : 
            navigation.length <= 5 ? 'grid-cols-5' : 
            navigation.length <= 6 ? 'grid-cols-6' : 'grid-cols-7'
          }`}>
            {navigation.map((item) => (
              <TabsTrigger 
                key={item.id} 
                value={item.id}
                className="flex items-center space-x-2 rounded-lg transition-all duration-300 focus-ring data-[state=active]:bg-gradient-to-r data-[state=active]:from-emerald-500 data-[state=active]:to-teal-600 data-[state=active]:text-white data-[state=active]:shadow-lg hover:bg-emerald-50"
              >
                <item.icon className="h-4 w-4" />
                <span className="hidden sm:inline font-medium">{item.label}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent value="dashboard" className="space-y-6 animate-fade-in">
            {getDashboardComponent()}
          </TabsContent>

          <TabsContent value="registry" className="space-y-6 animate-fade-in">
            {user.role === 'government' && <GovernmentRegistry />}
            {user.role === 'ngo' && <NGORegistry />}
            {user.role === 'citizen' && <CitizenRegistry />}
            {user.role === 'investor' && <InvestorRegistry />}
          </TabsContent>

          <TabsContent value="carbon-credits" className="space-y-6 animate-fade-in">
            {user.role === 'ngo' && <NGOCarbonCredits />}
            {user.role === 'citizen' && <CitizenCarbonCredits />}
            {user.role === 'investor' && <InvestorCarbonCredits />}
          </TabsContent>

          <TabsContent value="stakeholders" className="space-y-6 animate-fade-in">
            <StakeholderOnboarding />
          </TabsContent>

          <TabsContent value="data-integration" className="space-y-6 animate-fade-in">
            <DataIntegration />
          </TabsContent>

          <TabsContent value="feedback" className="space-y-6 animate-fade-in">
            <FeedbackSystem />
          </TabsContent>

          <TabsContent value="currency-exchange" className="space-y-6 animate-fade-in">
            <CurrencyExchange />
          </TabsContent>

          <TabsContent value="revenue" className="space-y-6 animate-fade-in">
            <RevenueBreakdown />
          </TabsContent>

          <TabsContent value="profile" className="space-y-6 animate-fade-in">
            <ProfilePage />
          </TabsContent>
        </Tabs>
      </div>

      {/* Footer */}
      <footer className="border-t glass-effect mt-16 animate-fade-in">
        <div className="container mx-auto px-6 py-12">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="animate-slide-up">
              <div className="flex items-center space-x-3 mb-6">
                <div className="h-10 w-10 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center shadow-lg glow-effect">
                  <Leaf className="h-6 w-6 text-white" />
                </div>
                <span className="text-xl font-bold text-gradient">CoastalChain</span>
              </div>
              <p className="text-sm text-gray-700 leading-relaxed">
                Securing coastal restoration through blockchain technology and community collaboration.
                Building a sustainable future together.
              </p>
              <div className="mt-4 flex space-x-4">
                <Badge variant="outline" className="border-emerald-200 text-emerald-700">
                  <Shield className="h-3 w-3 mr-1" />
                  Verified
                </Badge>
                <Badge variant="outline" className="border-blue-200 text-blue-700">
                  <Globe className="h-3 w-3 mr-1" />
                  Global
                </Badge>
              </div>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.1s' }}>
              <h4 className="font-semibold mb-4 text-gray-900 text-gradient">Platform</h4>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Plantation Registry</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Carbon Credits</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Data Integration</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Stakeholder Portal</li>
              </ul>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.2s' }}>
              <h4 className="font-semibold mb-4 text-gray-900 text-gradient">Blockchain</h4>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Smart Contracts</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Token Standards</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Verification</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Transparency</li>
              </ul>
            </div>
            
            <div className="animate-slide-up" style={{ animationDelay: '0.3s' }}>
              <h4 className="font-semibold mb-4 text-gray-900 text-gradient">Support</h4>
              <ul className="space-y-3 text-sm text-gray-700">
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Documentation</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">API Reference</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Community</li>
                <li className="hover:text-emerald-600 transition-colors cursor-pointer">Contact</li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-emerald-200/30 mt-12 pt-8">
            <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
              <p className="text-sm text-gray-600">
                &copy; 2024 CoastalChain. Built for sustainable coastal restoration.
              </p>
              <div className="flex items-center space-x-6 text-sm text-gray-600">
                <span className="hover:text-emerald-600 transition-colors cursor-pointer">Privacy Policy</span>
                <span className="hover:text-emerald-600 transition-colors cursor-pointer">Terms of Service</span>
                <span className="hover:text-emerald-600 transition-colors cursor-pointer">Carbon Credits</span>
              </div>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <AuthProvider>
      <MainApp />
    </AuthProvider>
  );
}