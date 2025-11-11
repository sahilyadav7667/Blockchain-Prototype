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
  Heart,
  Users,
  Award,
  Camera,
  Search,
  Filter,
  Star,
  Leaf,
  Droplets
} from "lucide-react";

interface CommunityProject {
  id: string;
  name: string;
  organization: string;
  location: string;
  distance: number;
  area: number;
  treesPlanted: number;
  targetTrees: number;
  volunteers: number;
  nextEvent: string;
  impact: 'high' | 'medium' | 'low';
  difficulty: 'easy' | 'moderate' | 'challenging';
  joined: boolean;
}

const mockProjects: CommunityProject[] = [
  {
    id: "1",
    name: "Kochi Marine Drive Restoration",
    organization: "Kochi Green Initiative",
    location: "Marine Drive, Kochi",
    distance: 2.3,
    area: 8.5,
    treesPlanted: 1840,
    targetTrees: 2200,
    volunteers: 156,
    nextEvent: "2024-09-15",
    impact: 'high',
    difficulty: 'easy',
    joined: true
  },
  {
    id: "2",
    name: "Vypin Island Mangrove Project",
    organization: "Coastal Community Group",
    location: "Vypin Island",
    distance: 12.7,
    area: 15.2,
    treesPlanted: 3200,
    targetTrees: 4500,
    volunteers: 89,
    nextEvent: "2024-09-20",
    impact: 'high',
    difficulty: 'moderate',
    joined: false
  },
  {
    id: "3",
    name: "Fort Kochi Heritage Restoration",
    organization: "Heritage Conservation Society",
    location: "Fort Kochi",
    distance: 4.1,
    area: 6.8,
    treesPlanted: 920,
    targetTrees: 1200,
    volunteers: 67,
    nextEvent: "2024-09-18",
    impact: 'medium',
    difficulty: 'easy',
    joined: false
  }
];

const userStats = {
  treesPlanted: 47,
  projectsJoined: 3,
  volunteerHours: 28,
  carbonOffset: 156,
  badges: ['Early Adopter', 'Tree Planter', 'Community Leader']
};

export function CitizenRegistry() {
  const [searchTerm, setSearchTerm] = useState("");
  const [locationFilter, setLocationFilter] = useState("all");
  const [difficultyFilter, setDifficultyFilter] = useState("all");

  const getImpactBadge = (impact: string) => {
    const impactConfig = {
      high: { color: "bg-green-100 text-green-800", label: "High Impact" },
      medium: { color: "bg-yellow-100 text-yellow-800", label: "Medium Impact" },
      low: { color: "bg-gray-100 text-gray-800", label: "Low Impact" }
    };
    const config = impactConfig[impact as keyof typeof impactConfig];
    return (
      <Badge className={`${config.color} border-0`}>
        {config.label}
      </Badge>
    );
  };

  const getDifficultyBadge = (difficulty: string) => {
    const difficultyConfig = {
      easy: { color: "bg-blue-100 text-blue-800", label: "Easy" },
      moderate: { color: "bg-orange-100 text-orange-800", label: "Moderate" },
      challenging: { color: "bg-red-100 text-red-800", label: "Challenging" }
    };
    const config = difficultyConfig[difficulty as keyof typeof difficultyConfig];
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
    const matchesLocation = locationFilter === "all" || project.location.includes(locationFilter);
    const matchesDifficulty = difficultyFilter === "all" || project.difficulty === difficultyFilter;
    return matchesSearch && matchesLocation && matchesDifficulty;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Community Plantations</h1>
          <p className="text-gray-600">Join local restoration projects and make a difference in your community</p>
        </div>
      </div>

      {/* Personal Stats */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <TreePine className="h-8 w-8 text-emerald-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{userStats.treesPlanted}</p>
              <p className="text-sm text-gray-600">Trees Planted</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Users className="h-8 w-8 text-blue-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{userStats.projectsJoined}</p>
              <p className="text-sm text-gray-600">Projects Joined</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Calendar className="h-8 w-8 text-purple-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{userStats.volunteerHours}</p>
              <p className="text-sm text-gray-600">Volunteer Hours</p>
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-4">
            <div className="text-center">
              <Leaf className="h-8 w-8 text-green-500 mx-auto mb-2" />
              <p className="text-2xl font-bold text-gray-900">{userStats.carbonOffset}</p>
              <p className="text-sm text-gray-600">CO₂ Offset (kg)</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Achievements */}
      <Card className="glass-effect">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-yellow-500" />
            <span>Your Achievements</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="flex flex-wrap gap-2">
            {userStats.badges.map((badge, index) => (
              <Badge key={index} className="bg-yellow-100 text-yellow-800 border-yellow-200">
                <Star className="h-3 w-3 mr-1" />
                {badge}
              </Badge>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Filters */}
      <Card className="glass-effect">
        <CardContent className="p-4">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search projects near you..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={locationFilter} onValueChange={setLocationFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by location" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Locations</SelectItem>
                <SelectItem value="Kochi">Kochi</SelectItem>
                <SelectItem value="Vypin">Vypin Island</SelectItem>
                <SelectItem value="Fort Kochi">Fort Kochi</SelectItem>
              </SelectContent>
            </Select>
            <Select value={difficultyFilter} onValueChange={setDifficultyFilter}>
              <SelectTrigger className="w-48">
                <SelectValue placeholder="Filter by difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Levels</SelectItem>
                <SelectItem value="easy">Easy</SelectItem>
                <SelectItem value="moderate">Moderate</SelectItem>
                <SelectItem value="challenging">Challenging</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Projects List */}
      <div className="space-y-4">
        {filteredProjects.map((project) => (
          <Card key={project.id} className="glass-effect card-hover">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                    {project.joined && (
                      <Badge className="bg-emerald-100 text-emerald-800 border-0">
                        <Heart className="h-3 w-3 mr-1 fill-current" />
                        Joined
                      </Badge>
                    )}
                    {getImpactBadge(project.impact)}
                    {getDifficultyBadge(project.difficulty)}
                  </div>
                  <p className="text-gray-600 mb-3">{project.organization}</p>
                  
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                    <div className="flex items-center space-x-2">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location} ({project.distance} km away)</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Users className="h-4 w-4" />
                      <span>{project.volunteers} volunteers</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <TreePine className="h-4 w-4" />
                      <span>{project.area} hectares</span>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4" />
                      <span>Next: {new Date(project.nextEvent).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Camera className="h-4 w-4 mr-1" />
                    Photos
                  </Button>
                  {project.joined ? (
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700 text-white">
                      View Details
                    </Button>
                  ) : (
                    <Button size="sm" className="btn-primary text-white">
                      Join Project
                    </Button>
                  )}
                </div>
              </div>

              {/* Progress */}
              <div className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span className="text-gray-600">Planting Progress</span>
                  <span className="font-medium">{project.treesPlanted}/{project.targetTrees} trees</span>
                </div>
                <Progress value={(project.treesPlanted / project.targetTrees) * 100} className="h-2" />
                <p className="text-xs text-gray-500">{Math.round((project.treesPlanted / project.targetTrees) * 100)}% completed</p>
              </div>

              {/* Impact Metrics */}
              <div className="mt-4 grid grid-cols-3 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-lg font-bold text-green-600">{Math.round(project.treesPlanted * 3.2)}</p>
                  <p className="text-xs text-gray-600">kg CO₂/year</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-blue-600">{Math.round(project.area * 15)}</p>
                  <p className="text-xs text-gray-600">Wildlife Supported</p>
                </div>
                <div className="text-center">
                  <p className="text-lg font-bold text-purple-600">{Math.round(project.area * 0.8)}</p>
                  <p className="text-xs text-gray-600">Species Variety</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
}