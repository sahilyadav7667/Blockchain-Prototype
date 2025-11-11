import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Textarea } from "../ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Progress } from "../ui/progress";
import { 
  TreePine, 
  MapPin, 
  Calendar, 
  Camera,
  Plus,
  Upload,
  TrendingUp,
  Users,
  Droplets,
  Leaf
} from "lucide-react";

interface Project {
  id: string;
  name: string;
  location: string;
  startDate: string;
  area: number;
  targetTrees: number;
  plantedTrees: number;
  survivalRate: number;
  status: 'planning' | 'active' | 'completed' | 'monitoring';
  carbonCredits: number;
  budget: number;
  spent: number;
}

const mockProjects: Project[] = [
  {
    id: "1",
    name: "Vembanad Lake Mangrove Project",
    location: "Kumarakom, Kerala",
    startDate: "2024-01-15",
    area: 15.5,
    targetTrees: 3200,
    plantedTrees: 2840,
    survivalRate: 94,
    status: 'active',
    carbonCredits: 1420,
    budget: 850000,
    spent: 632000
  },
  {
    id: "2",
    name: "Backwater Restoration Initiative",
    location: "Alleppey, Kerala",
    startDate: "2024-03-10",
    area: 22.8,
    targetTrees: 4800,
    plantedTrees: 4800,
    survivalRate: 89,
    status: 'monitoring',
    carbonCredits: 2156,
    budget: 1200000,
    spent: 1180000
  }
];

export function NGORegistry() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [showNewProject, setShowNewProject] = useState(false);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      planning: { color: "bg-blue-100 text-blue-800", label: "Planning" },
      active: { color: "bg-green-100 text-green-800", label: "Active" },
      completed: { color: "bg-purple-100 text-purple-800", label: "Completed" },
      monitoring: { color: "bg-orange-100 text-orange-800", label: "Monitoring" }
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <Badge className={`${config.color} border-0`}>
        {config.label}
      </Badge>
    );
  };

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">My Restoration Projects</h1>
          <p className="text-gray-600">Manage your organization's coastal restoration initiatives</p>
        </div>
        <Button 
          onClick={() => setShowNewProject(true)}
          className="btn-primary text-white"
        >
          <Plus className="h-4 w-4 mr-2" />
          New Project
        </Button>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Active Projects</p>
                <p className="text-2xl font-bold text-gray-900">3</p>
                <p className="text-xs text-green-600 font-medium">2 new this quarter</p>
              </div>
              <TreePine className="h-8 w-8 text-emerald-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Trees Planted</p>
                <p className="text-2xl font-bold text-gray-900">7,640</p>
                <p className="text-xs text-green-600 font-medium">91% survival rate</p>
              </div>
              <Leaf className="h-8 w-8 text-green-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Area Restored</p>
                <p className="text-2xl font-bold text-gray-900">38.3</p>
                <p className="text-xs text-blue-600 font-medium">hectares</p>
              </div>
              <MapPin className="h-8 w-8 text-blue-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Carbon Credits</p>
                <p className="text-2xl font-bold text-gray-900">3,576</p>
                <p className="text-xs text-purple-600 font-medium">CCT generated</p>
              </div>
              <TrendingUp className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Cards */}
      <div className="space-y-6">
        {mockProjects.map((project) => (
          <Card key={project.id} className="glass-effect card-hover">
            <CardContent className="p-6">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <div className="flex items-center space-x-3 mb-2">
                    <h3 className="text-xl font-semibold text-gray-900">{project.name}</h3>
                    {getStatusBadge(project.status)}
                  </div>
                  <div className="flex items-center text-gray-600 space-x-4">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-4 w-4" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-4 w-4" />
                      <span>Started {new Date(project.startDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Camera className="h-4 w-4 mr-1" />
                    Upload Photos
                  </Button>
                  <Button variant="outline" size="sm">
                    <Upload className="h-4 w-4 mr-1" />
                    Update Data
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {/* Planting Progress */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Planting Progress</span>
                    <span className="font-medium">{project.plantedTrees}/{project.targetTrees}</span>
                  </div>
                  <Progress value={(project.plantedTrees / project.targetTrees) * 100} className="h-2" />
                  <p className="text-xs text-gray-500">{Math.round((project.plantedTrees / project.targetTrees) * 100)}% completed</p>
                </div>

                {/* Survival Rate */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Survival Rate</span>
                    <span className="font-medium">{project.survivalRate}%</span>
                  </div>
                  <Progress value={project.survivalRate} className="h-2" />
                  <p className="text-xs text-green-600">Excellent health</p>
                </div>

                {/* Budget Usage */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Budget Used</span>
                    <span className="font-medium">₹{(project.spent / 1000).toFixed(0)}K</span>
                  </div>
                  <Progress value={(project.spent / project.budget) * 100} className="h-2" />
                  <p className="text-xs text-gray-500">₹{(project.budget / 1000).toFixed(0)}K total</p>
                </div>

                {/* Carbon Credits */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Carbon Credits</span>
                    <span className="font-medium">{project.carbonCredits} CCT</span>
                  </div>
                  <Progress value={75} className="h-2" />
                  <p className="text-xs text-purple-600">Ready for tokenization</p>
                </div>
              </div>

              {/* Key Metrics */}
              <div className="mt-6 grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-gray-100">
                <div className="text-center">
                  <p className="text-2xl font-bold text-emerald-600">{project.area}</p>
                  <p className="text-xs text-gray-600">Hectares</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-blue-600">{Math.round(project.area * 0.8)}</p>
                  <p className="text-xs text-gray-600">Species Variety</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-purple-600">{Math.round(project.plantedTrees / 30)}</p>
                  <p className="text-xs text-gray-600">Community Members</p>
                </div>
                <div className="text-center">
                  <p className="text-2xl font-bold text-orange-600">A+</p>
                  <p className="text-xs text-gray-600">Impact Score</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* New Project Form */}
      {showNewProject && (
        <Card className="glass-effect animate-scale-in">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Plus className="h-5 w-5" />
              <span>Create New Project</span>
            </CardTitle>
            <CardDescription>
              Submit a new coastal restoration project for government approval
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Project Name</label>
                <Input placeholder="Enter project name" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Location</label>
                <Input placeholder="District, Kerala" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Area (hectares)</label>
                <Input type="number" placeholder="0.0" />
              </div>
              <div>
                <label className="text-sm font-medium text-gray-700 mb-1 block">Target Trees</label>
                <Input type="number" placeholder="0" />
              </div>
            </div>
            
            <div>
              <label className="text-sm font-medium text-gray-700 mb-1 block">Project Description</label>
              <Textarea placeholder="Describe your restoration project, objectives, and expected outcomes..." rows={3} />
            </div>

            <div className="flex justify-end space-x-3">
              <Button variant="outline" onClick={() => setShowNewProject(false)}>
                Cancel
              </Button>
              <Button className="btn-primary text-white">
                Submit for Approval
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}