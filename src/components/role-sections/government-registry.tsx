import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../ui/card";
import { Button } from "../ui/button";
import { Badge } from "../ui/badge";
import { Input } from "../ui/input";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  TreePine, 
  MapPin, 
  Calendar, 
  Users, 
  Eye,
  CheckCircle,
  XCircle,
  AlertTriangle,
  Search,
  Filter,
  FileText,
  Download
} from "lucide-react";

interface PlantationProject {
  id: string;
  name: string;
  location: string;
  organization: string;
  area: number;
  treesPlanted: number;
  status: 'pending' | 'approved' | 'rejected' | 'monitoring';
  submissionDate: string;
  lastUpdate: string;
  verificationLevel: 'unverified' | 'field-verified' | 'drone-verified' | 'satellite-verified';
}

const mockProjects: PlantationProject[] = [
  {
    id: "1",
    name: "Kochi Mangrove Restoration",
    location: "Kochi, Kerala",
    organization: "Green Future Foundation",
    area: 25.5,
    treesPlanted: 5200,
    status: 'approved',
    submissionDate: "2024-01-15",
    lastUpdate: "2024-09-01",
    verificationLevel: 'drone-verified'
  },
  {
    id: "2",
    name: "Kollam Coastal Protection",
    location: "Kollam, Kerala",
    organization: "Coastal Community Group",
    area: 18.2,
    treesPlanted: 3650,
    status: 'pending',
    submissionDate: "2024-08-20",
    lastUpdate: "2024-08-25",
    verificationLevel: 'field-verified'
  },
  {
    id: "3",
    name: "Alappuzha Backwater Conservation",
    location: "Alappuzha, Kerala",
    organization: "EcoRestoration Initiative",
    area: 32.8,
    treesPlanted: 6840,
    status: 'monitoring',
    submissionDate: "2024-03-10",
    lastUpdate: "2024-09-05",
    verificationLevel: 'satellite-verified'
  }
];

export function GovernmentRegistry() {
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [selectedProject, setSelectedProject] = useState<PlantationProject | null>(null);

  const getStatusBadge = (status: string) => {
    const statusConfig = {
      pending: { color: "bg-yellow-100 text-yellow-800", icon: AlertTriangle },
      approved: { color: "bg-green-100 text-green-800", icon: CheckCircle },
      rejected: { color: "bg-red-100 text-red-800", icon: XCircle },
      monitoring: { color: "bg-blue-100 text-blue-800", icon: Eye }
    };
    const config = statusConfig[status as keyof typeof statusConfig];
    return (
      <Badge className={`${config.color} border-0`}>
        <config.icon className="h-3 w-3 mr-1" />
        {status.charAt(0).toUpperCase() + status.slice(1)}
      </Badge>
    );
  };

  const getVerificationBadge = (level: string) => {
    const verificationConfig = {
      'unverified': { color: "bg-gray-100 text-gray-800", label: "Unverified" },
      'field-verified': { color: "bg-blue-100 text-blue-800", label: "Field Verified" },
      'drone-verified': { color: "bg-purple-100 text-purple-800", label: "Drone Verified" },
      'satellite-verified': { color: "bg-emerald-100 text-emerald-800", label: "Satellite Verified" }
    };
    const config = verificationConfig[level as keyof typeof verificationConfig];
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
    const matchesStatus = statusFilter === "all" || project.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="space-y-6 animate-fade-in">
      {/* Header */}
      <div className="flex justify-between items-start">
        <div>
          <h1 className="text-3xl font-bold text-gradient mb-2">Plantation Registry Management</h1>
          <p className="text-gray-600">Oversee and manage all coastal restoration projects across Kerala</p>
        </div>
        <div className="flex space-x-3">
          <Button variant="outline" className="flex items-center space-x-2">
            <Download className="h-4 w-4" />
            <span>Export Data</span>
          </Button>
          <Button className="btn-primary text-white">
            <FileText className="h-4 w-4 mr-2" />
            Generate Report
          </Button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Projects</p>
                <p className="text-2xl font-bold text-gray-900">24</p>
                <p className="text-xs text-green-600 font-medium">+3 this month</p>
              </div>
              <TreePine className="h-8 w-8 text-emerald-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Pending Approval</p>
                <p className="text-2xl font-bold text-gray-900">7</p>
                <p className="text-xs text-yellow-600 font-medium">Requires action</p>
              </div>
              <AlertTriangle className="h-8 w-8 text-yellow-500" />
            </div>
          </CardContent>
        </Card>

        <Card className="stat-card card-hover">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-gray-600">Total Area</p>
                <p className="text-2xl font-bold text-gray-900">847</p>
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
                <p className="text-sm font-medium text-gray-600">Active Partners</p>
                <p className="text-2xl font-bold text-gray-900">18</p>
                <p className="text-xs text-purple-600 font-medium">organizations</p>
              </div>
              <Users className="h-8 w-8 text-purple-500" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Filters and Search */}
      <Card className="glass-effect">
        <CardContent className="p-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
                <Input
                  placeholder="Search projects, locations, or organizations..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10"
                />
              </div>
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-48">
                <Filter className="h-4 w-4 mr-2" />
                <SelectValue placeholder="Filter by status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="pending">Pending</SelectItem>
                <SelectItem value="approved">Approved</SelectItem>
                <SelectItem value="monitoring">Monitoring</SelectItem>
                <SelectItem value="rejected">Rejected</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Projects List */}
      <Tabs defaultValue="list" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="list">List View</TabsTrigger>
          <TabsTrigger value="map">Map View</TabsTrigger>
        </TabsList>

        <TabsContent value="list" className="space-y-4">
          {filteredProjects.map((project) => (
            <Card key={project.id} className="glass-effect card-hover">
              <CardContent className="p-6">
                <div className="flex justify-between items-start">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-lg font-semibold text-gray-900">{project.name}</h3>
                      {getStatusBadge(project.status)}
                      {getVerificationBadge(project.verificationLevel)}
                    </div>
                    
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-sm text-gray-600">
                      <div className="flex items-center space-x-2">
                        <MapPin className="h-4 w-4" />
                        <span>{project.location}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Users className="h-4 w-4" />
                        <span>{project.organization}</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <TreePine className="h-4 w-4" />
                        <span>{project.treesPlanted.toLocaleString()} trees</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <Calendar className="h-4 w-4" />
                        <span>{project.area} hectares</span>
                      </div>
                    </div>
                    
                    <div className="mt-3 flex items-center justify-between text-xs text-gray-500">
                      <span>Submitted: {new Date(project.submissionDate).toLocaleDateString()}</span>
                      <span>Last updated: {new Date(project.lastUpdate).toLocaleDateString()}</span>
                    </div>
                  </div>
                  
                  <div className="flex space-x-2">
                    <Button variant="outline" size="sm">
                      <Eye className="h-4 w-4 mr-1" />
                      Review
                    </Button>
                    {project.status === 'pending' && (
                      <>
                        <Button size="sm" className="bg-green-600 hover:bg-green-700 text-white">
                          <CheckCircle className="h-4 w-4 mr-1" />
                          Approve
                        </Button>
                        <Button variant="outline" size="sm" className="border-red-200 text-red-600 hover:bg-red-50">
                          <XCircle className="h-4 w-4 mr-1" />
                          Reject
                        </Button>
                      </>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </TabsContent>

        <TabsContent value="map">
          <Card className="glass-effect">
            <CardContent className="p-6">
              <div className="h-96 bg-gray-100 rounded-lg flex items-center justify-center">
                <div className="text-center">
                  <MapPin className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <h3 className="text-lg font-semibold text-gray-700 mb-2">Interactive Map View</h3>
                  <p className="text-gray-600">Geographic visualization of all plantation projects</p>
                  <Button className="mt-4 btn-primary text-white">
                    Enable Map Integration
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}