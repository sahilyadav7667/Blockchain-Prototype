import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { Separator } from "./ui/separator";
import { 
  User, 
  Shield, 
  Users, 
  Coins,
  ExternalLink,
  Globe,
  MapPin,
  Phone,
  Mail,
  Calendar,
  Award,
  TrendingUp,
  FileText,
  Link as LinkIcon,
  Edit,
  Save,
  Building,
  TreePine
} from "lucide-react";
import { useAuth } from "./auth-context";

const roleConfig = {
  government: { 
    label: "Government", 
    color: "bg-blue-100 text-blue-800", 
    icon: Shield,
    description: "Administrative oversight and project approvals",
    webApps: [
      { name: "National Forest Portal", url: "https://forestportal.gov.in/", description: "Official forest management system" },
      { name: "e-Green Watch", url: "https://egreenwatch.nic.in/", description: "Environmental monitoring platform" },
      { name: "Climate Change Portal", url: "https://climatechange.gov.in/", description: "Climate action initiatives" }
    ]
  },
  citizen: { 
    label: "Citizen", 
    color: "bg-green-100 text-green-800", 
    icon: User,
    description: "Community participation and carbon marketplace access",
    webApps: [
      { name: "MyGov Platform", url: "https://www.mygov.in/", description: "Citizen engagement portal" },
      { name: "Swachh Bharat", url: "https://swachhbharat.mygov.in/", description: "Clean India mission portal" },
      { name: "Climate Action Tracker", url: "https://climateactiontracker.org/", description: "Track your climate impact" }
    ]
  },
  ngo: { 
    label: "NGO", 
    color: "bg-purple-100 text-purple-800", 
    icon: Users,
    description: "Project management and carbon credit generation",
    webApps: [
      { name: "NGO Darpan", url: "https://ngodarpan.gov.in/", description: "NGO partnership platform" },
      { name: "Give India", url: "https://www.giveindia.org/", description: "Fundraising and donations" },
      { name: "VolunteerHub", url: "https://www.volunteerhub.com/", description: "Volunteer management system" }
    ]
  },
  investor: { 
    label: "Investor", 
    color: "bg-orange-100 text-orange-800", 
    icon: Coins,
    description: "Professional trading and investment analysis",
    webApps: [
      { name: "Carbon Credit Exchange", url: "https://www.theice.com/", description: "Global carbon trading platform" },
      { name: "Green Investment Bank", url: "https://www.greeninvestmentgroup.com/", description: "Sustainable investment solutions" },
      { name: "ESG Analytics", url: "https://www.msci.com/esg-investing", description: "Environmental impact analysis" }
    ]
  }
};

export function ProfilePage() {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    name: user?.name || "",
    email: user?.email || "",
    organization: user?.organization || "",
    location: "Mumbai, Maharashtra",
    phone: "+91 98765 43210",
    joinDate: "January 2024",
    bio: "Passionate about coastal restoration and sustainable development through blockchain technology."
  });

  if (!user) return null;

  const config = roleConfig[user.role];
  const Icon = config.icon;

  const handleSave = () => {
    setIsEditing(false);
    // In a real app, this would save to the backend
  };

  const stats = {
    government: [
      { label: "Projects Approved", value: "156", icon: Award },
      { label: "Active Permits", value: "89", icon: FileText },
      { label: "Compliance Rate", value: "98.2%", icon: TrendingUp },
      { label: "Regional Coverage", value: "12 States", icon: MapPin }
    ],
    ngo: [
      { label: "Active Projects", value: "23", icon: TreePine },
      { label: "Carbon Credits Generated", value: "12,450", icon: Coins },
      { label: "Trees Planted", value: "8,967", icon: TreePine },
      { label: "Community Members", value: "1,234", icon: Users }
    ],
    citizen: [
      { label: "Projects Participated", value: "5", icon: TreePine },
      { label: "Carbon Credits Purchased", value: "125", icon: Coins },
      { label: "Community Points", value: "2,340", icon: Award },
      { label: "Environmental Impact", value: "98 kg CO₂", icon: TrendingUp }
    ],
    investor: [
      { label: "Total Investment", value: "₹45.6L", icon: Coins },
      { label: "Active Positions", value: "12", icon: TrendingUp },
      { label: "Carbon Credits Traded", value: "5,678", icon: Coins },
      { label: "ROI This Year", value: "23.4%", icon: Award }
    ]
  };

  const currentStats = stats[user.role] || [];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Profile Settings
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage your account information and connected applications
          </p>
        </div>
        <Button 
          onClick={isEditing ? handleSave : () => setIsEditing(true)}
          className={`${isEditing ? 'bg-green-600 hover:bg-green-700' : 'bg-emerald-600 hover:bg-emerald-700'}`}
        >
          {isEditing ? (
            <>
              <Save className="h-4 w-4 mr-2" />
              Save Changes
            </>
          ) : (
            <>
              <Edit className="h-4 w-4 mr-2" />
              Edit Profile
            </>
          )}
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Information */}
        <div className="lg:col-span-2 space-y-6">
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <User className="h-5 w-5 text-emerald-600" />
                <span>Personal Information</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center space-x-6">
                <Avatar className="h-20 w-20 ring-4 ring-emerald-500/20">
                  <AvatarFallback className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xl font-bold">
                    {profileData.name.charAt(0).toUpperCase()}
                  </AvatarFallback>
                </Avatar>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h2 className="text-2xl font-bold">{profileData.name}</h2>
                    <Badge className={`${config.color} border-0`}>
                      <Icon className="h-3 w-3 mr-1" />
                      {config.label}
                    </Badge>
                  </div>
                  <p className="text-gray-600">{config.description}</p>
                </div>
              </div>

              <Separator />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-sm font-medium mb-2 block">Full Name</label>
                  {isEditing ? (
                    <Input 
                      value={profileData.name}
                      onChange={(e) => setProfileData({...profileData, name: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 border rounded-lg bg-gray-50">{profileData.name}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Email Address</label>
                  {isEditing ? (
                    <Input 
                      value={profileData.email}
                      onChange={(e) => setProfileData({...profileData, email: e.target.value})}
                      type="email"
                    />
                  ) : (
                    <p className="p-2 border rounded-lg bg-gray-50">{profileData.email}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Organization</label>
                  {isEditing ? (
                    <Input 
                      value={profileData.organization}
                      onChange={(e) => setProfileData({...profileData, organization: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 border rounded-lg bg-gray-50">{profileData.organization}</p>
                  )}
                </div>

                <div>
                  <label className="text-sm font-medium mb-2 block">Location</label>
                  {isEditing ? (
                    <Input 
                      value={profileData.location}
                      onChange={(e) => setProfileData({...profileData, location: e.target.value})}
                    />
                  ) : (
                    <p className="p-2 border rounded-lg bg-gray-50">{profileData.location}</p>
                  )}
                </div>
              </div>

              <div>
                <label className="text-sm font-medium mb-2 block">Bio</label>
                {isEditing ? (
                  <textarea 
                    className="w-full p-2 border rounded-lg min-h-20 resize-none"
                    value={profileData.bio}
                    onChange={(e) => setProfileData({...profileData, bio: e.target.value})}
                  />
                ) : (
                  <p className="p-2 border rounded-lg bg-gray-50">{profileData.bio}</p>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Connected Web Applications */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Globe className="h-5 w-5 text-blue-600" />
                <span>Connected Web Applications</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {config.webApps.map((app, index) => (
                  <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-all duration-300 group">
                    <div className="flex items-start justify-between mb-3">
                      <div className="flex items-center space-x-2">
                        <div className="p-2 rounded-lg bg-gradient-to-r from-blue-500 to-indigo-600">
                          <Globe className="h-4 w-4 text-white" />
                        </div>
                        <div>
                          <h3 className="font-semibold text-sm group-hover:text-blue-700 transition-colors">
                            {app.name}
                          </h3>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs bg-green-50 text-green-700 border-green-200">
                        Connected
                      </Badge>
                    </div>
                    
                    <p className="text-xs text-gray-600 mb-3">{app.description}</p>
                    
                    <Button 
                      variant="outline" 
                      size="sm" 
                      className="w-full group-hover:bg-blue-50 group-hover:border-blue-200 transition-colors"
                      onClick={() => window.open(app.url, '_blank')}
                    >
                      <ExternalLink className="h-3 w-3 mr-2" />
                      Open Platform
                    </Button>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Quick Stats */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <TrendingUp className="h-5 w-5 text-emerald-600" />
                <span>Quick Stats</span>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {currentStats.map((stat, index) => {
                  const StatIcon = stat.icon;
                  return (
                    <div key={index} className="flex items-center justify-between p-3 bg-gradient-to-r from-gray-50 to-gray-100 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div className="p-2 rounded-lg bg-white shadow-sm">
                          <StatIcon className="h-4 w-4 text-emerald-600" />
                        </div>
                        <span className="text-sm font-medium text-gray-700">{stat.label}</span>
                      </div>
                      <span className="font-bold text-emerald-700">{stat.value}</span>
                    </div>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          {/* Account Details */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <Building className="h-5 w-5 text-purple-600" />
                <span>Account Details</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Email</p>
                  <p className="text-xs text-gray-600">{profileData.email}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Phone className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Phone</p>
                  <p className="text-xs text-gray-600">{profileData.phone}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <MapPin className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Location</p>
                  <p className="text-xs text-gray-600">{profileData.location}</p>
                </div>
              </div>

              <div className="flex items-center space-x-3">
                <Calendar className="h-4 w-4 text-gray-500" />
                <div>
                  <p className="text-sm font-medium">Member Since</p>
                  <p className="text-xs text-gray-600">{profileData.joinDate}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* External Registry Links */}
          <Card className="border-0 shadow-md">
            <CardHeader>
              <CardTitle className="flex items-center space-x-2">
                <LinkIcon className="h-5 w-5 text-yellow-600" />
                <span>Carbon Registries</span>
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <Button 
                variant="outline" 
                className="w-full justify-start hover:bg-yellow-50 hover:border-yellow-200"
                onClick={() => window.open('https://www.goldstandard.org/', '_blank')}
              >
                <Award className="h-4 w-4 mr-2 text-yellow-600" />
                Gold Standard Registry
              </Button>

              <Button 
                variant="outline" 
                className="w-full justify-start hover:bg-blue-50 hover:border-blue-200"
                onClick={() => window.open('https://verra.org/', '_blank')}
              >
                <Globe className="h-4 w-4 mr-2 text-blue-600" />
                Verra Registry
              </Button>

              <Button 
                variant="outline" 
                className="w-full justify-start hover:bg-green-50 hover:border-green-200"
                onClick={() => window.open('https://www.climateactionreserve.org/', '_blank')}
              >
                <TreePine className="h-4 w-4 mr-2 text-green-600" />
                Climate Action Reserve
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}