import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { 
  TreePine, 
  Award, 
  MapPin, 
  Camera, 
  Coins,
  Calendar,
  Users,
  Leaf,
  Heart,
  Star
} from "lucide-react";

export function CitizenDashboard() {
  const stats = [
    {
      title: "Trees Planted",
      value: "47",
      change: "+3 this week",
      icon: TreePine,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Carbon Credits Earned",
      value: "12.5 CCT",
      change: "+2.1 this month",
      icon: Coins,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Community Rank",
      value: "#23",
      change: "↑5 positions",
      icon: Award,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    },
    {
      title: "Days Active",
      value: "89",
      change: "Streak: 12 days",
      icon: Calendar,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    }
  ];

  const myContributions = [
    {
      id: "C-001",
      activity: "Mangrove Planting",
      location: "Kochi Backwaters",
      date: "2024-03-15",
      trees: 5,
      credits: "1.2 CCT",
      status: "verified",
      photos: 3
    },
    {
      id: "C-002",
      activity: "Beach Cleanup & Planting",
      location: "Marina Beach, Chennai",
      date: "2024-03-10",
      trees: 8,
      credits: "2.1 CCT",
      status: "verified",
      photos: 6
    },
    {
      id: "C-003",
      activity: "Community Garden",
      location: "Local Park",
      date: "2024-03-08",
      trees: 3,
      credits: "0.8 CCT",
      status: "pending",
      photos: 2
    }
  ];

  const nearbyProjects = [
    {
      name: "Coastal Restoration Initiative",
      location: "2.3 km away",
      organizer: "Green Future Foundation",
      date: "March 22, 2024",
      volunteers: 45,
      slotsLeft: 15
    },
    {
      name: "Mangrove Nursery Setup",
      location: "5.1 km away", 
      organizer: "Local Environmental Group",
      date: "March 25, 2024",
      volunteers: 23,
      slotsLeft: 7
    },
    {
      name: "School Plantation Drive",
      location: "1.8 km away",
      organizer: "Coastal Community Center",
      date: "March 28, 2024",
      volunteers: 67,
      slotsLeft: 23
    }
  ];

  const achievements = [
    { name: "First Tree", icon: TreePine, description: "Planted your first tree", earned: true },
    { name: "Green Warrior", icon: Leaf, description: "Plant 50 trees", earned: false, progress: 47 },
    { name: "Community Helper", icon: Users, description: "Join 10 community events", earned: true },
    { name: "Photo Champion", icon: Camera, description: "Upload 100 photos", earned: false, progress: 67 },
    { name: "Carbon Saver", icon: Heart, description: "Earn 25 carbon credits", earned: false, progress: 12.5 },
    { name: "Streak Master", icon: Star, description: "30-day activity streak", earned: false, progress: 12 }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
            Citizen Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Track your environmental impact and join community restoration efforts
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center gap-2">
            <TreePine className="h-3 w-3" />
            Eco Contributor
          </Badge>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <Card key={stat.title} className="border-0 shadow-md hover:shadow-lg transition-shadow">
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium text-gray-600">{stat.title}</CardTitle>
              <div className={`p-2 rounded-lg ${stat.bgColor}`}>
                <stat.icon className={`h-4 w-4 ${stat.color}`} />
              </div>
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
              <div className="text-xs text-muted-foreground mt-1">{stat.change}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* My Contributions */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TreePine className="h-5 w-5 text-green-600" />
              <span>My Contributions</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {myContributions.map((contribution) => (
                <div key={contribution.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{contribution.activity}</h4>
                    <Badge variant={contribution.status === 'verified' ? 'default' : 'secondary'}>
                      {contribution.status}
                    </Badge>
                  </div>
                  
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{contribution.location}</span>
                    </div>
                    <div className="flex items-center space-x-4">
                      <span>🌳 {contribution.trees} trees</span>
                      <span>💰 {contribution.credits}</span>
                      <span>📸 {contribution.photos} photos</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-3">
                    <span className="text-xs text-gray-500">{contribution.date}</span>
                    <Button variant="outline" size="sm">
                      View Details
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Nearby Projects */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>Nearby Projects</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {nearbyProjects.map((project, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{project.name}</h4>
                    <Badge variant="outline">{project.location}</Badge>
                  </div>
                  
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>Organizer:</strong> {project.organizer}</p>
                    <p><strong>Date:</strong> {project.date}</p>
                    <div className="flex items-center justify-between">
                      <span>{project.volunteers} volunteers joined</span>
                      <span className="text-green-600 font-medium">{project.slotsLeft} slots left</span>
                    </div>
                  </div>

                  <Button className="w-full mt-3 bg-green-600 hover:bg-green-700">
                    Join Project
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-purple-600" />
            <span>Achievements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {achievements.map((achievement, index) => (
              <div 
                key={index} 
                className={`border rounded-lg p-4 text-center transition-all ${
                  achievement.earned 
                    ? 'bg-gradient-to-br from-yellow-50 to-orange-50 border-yellow-200' 
                    : 'bg-gray-50 border-gray-200'
                }`}
              >
                <div className={`p-3 rounded-full inline-flex items-center justify-center mb-3 ${
                  achievement.earned ? 'bg-yellow-100' : 'bg-gray-200'
                }`}>
                  <achievement.icon className={`h-6 w-6 ${
                    achievement.earned ? 'text-yellow-600' : 'text-gray-500'
                  }`} />
                </div>
                
                <h4 className={`font-medium mb-1 ${
                  achievement.earned ? 'text-gray-900' : 'text-gray-600'
                }`}>
                  {achievement.name}
                </h4>
                
                <p className="text-xs text-gray-500 mb-2">{achievement.description}</p>
                
                {!achievement.earned && achievement.progress !== undefined && (
                  <div className="space-y-1">
                    <Progress 
                      value={typeof achievement.progress === 'number' 
                        ? (achievement.progress / (achievement.name === 'Green Warrior' ? 50 : 
                           achievement.name === 'Carbon Saver' ? 25 : 
                           achievement.name === 'Photo Champion' ? 100 : 30)) * 100
                        : 0
                      } 
                      className="h-2" 
                    />
                    <span className="text-xs text-gray-500">
                      {achievement.progress}/
                      {achievement.name === 'Green Warrior' ? 50 : 
                       achievement.name === 'Carbon Saver' ? 25 : 
                       achievement.name === 'Photo Champion' ? 100 : 30}
                    </span>
                  </div>
                )}
                
                {achievement.earned && (
                  <Badge className="bg-yellow-100 text-yellow-800">Earned ✨</Badge>
                )}
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Environmental Impact */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Leaf className="h-5 w-5 text-green-600" />
            <span>Your Environmental Impact</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-700">47 kg</div>
              <p className="text-sm text-green-600">CO₂ Absorbed</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-700">1,234 L</div>
              <p className="text-sm text-blue-600">Water Conserved</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-700">15 m²</div>
              <p className="text-sm text-purple-600">Habitat Created</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-700">89 days</div>
              <p className="text-sm text-orange-600">Active Streak</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}