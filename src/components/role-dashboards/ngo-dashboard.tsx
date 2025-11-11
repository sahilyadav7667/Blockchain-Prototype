import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { 
  TreePine, 
  Users, 
  MapPin, 
  DollarSign, 
  Calendar,
  Target,
  Award,
  TrendingUp,
  Heart,
  Globe
} from "lucide-react";

export function NGODashboard() {
  const stats = [
    {
      title: "Active Projects",
      value: "12",
      change: "+2 this month",
      icon: TreePine,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Volunteers Engaged",
      value: "234",
      change: "+45 this week",
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Funding Raised",
      value: "$125K",
      change: "+$23K this month",
      icon: DollarSign,
      color: "text-emerald-600",
      bgColor: "bg-emerald-100"
    },
    {
      title: "Trees Planted",
      value: "8,456",
      change: "+1,234 this month",
      icon: Award,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    }
  ];

  const activeProjects = [
    {
      id: "NGO-P-001",
      name: "Mangrove Restoration Phase 3",
      location: "Sundarbans Delta",
      progress: 78,
      volunteers: 45,
      funding: "$45,000",
      targetTrees: 2000,
      plantedTrees: 1560,
      startDate: "2024-01-15",
      endDate: "2024-06-15",
      status: "active"
    },
    {
      id: "NGO-P-002",
      name: "Coastal Forest Revival",
      location: "Kerala Backwaters",
      progress: 65,
      volunteers: 32,
      funding: "$32,000",
      targetTrees: 1500,
      plantedTrees: 975,
      startDate: "2024-02-01",
      endDate: "2024-07-01",
      status: "active"
    },
    {
      id: "NGO-P-003",
      name: "Community Education Program",
      location: "Chennai Coast",
      progress: 45,
      volunteers: 18,
      funding: "$18,000",
      targetTrees: 800,
      plantedTrees: 360,
      startDate: "2024-03-01",
      endDate: "2024-08-01",
      status: "active"
    }
  ];

  const upcomingEvents = [
    {
      name: "Beach Cleanup & Plantation Drive",
      date: "March 22, 2024",
      time: "8:00 AM - 2:00 PM",
      location: "Marina Beach, Chennai",
      volunteers: 67,
      maxVolunteers: 100
    },
    {
      name: "Mangrove Nursery Workshop",
      date: "March 25, 2024", 
      time: "10:00 AM - 4:00 PM",
      location: "Environmental Center",
      volunteers: 23,
      maxVolunteers: 30
    },
    {
      name: "School Awareness Program",
      date: "March 28, 2024",
      time: "9:00 AM - 12:00 PM",
      location: "Coastal High School",
      volunteers: 15,
      maxVolunteers: 20
    }
  ];

  const impactMetrics = [
    { label: "Carbon Credits Generated", value: "2,456 CCT", icon: Globe, color: "text-green-600" },
    { label: "Communities Reached", value: "67", icon: Heart, color: "text-red-600" },
    { label: "Hectares Restored", value: "456", icon: MapPin, color: "text-blue-600" },
    { label: "Partnerships Formed", value: "23", icon: Target, color: "text-purple-600" }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
            NGO Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Manage projects, track impact, and coordinate restoration efforts
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center gap-2">
            <Heart className="h-3 w-3" />
            Verified NGO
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
              <div className="flex items-center space-x-2 text-xs text-muted-foreground mt-1">
                <TrendingUp className="h-3 w-3" />
                <span>{stat.change}</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Active Projects */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <TreePine className="h-5 w-5 text-green-600" />
              <span>Active Projects</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {activeProjects.map((project) => (
                <div key={project.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{project.name}</h4>
                    <Badge className="bg-green-100 text-green-800">{project.status}</Badge>
                  </div>
                  
                  <div className="text-sm text-gray-600 space-y-1 mb-3">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{project.location}</span>
                    </div>
                    <div className="flex items-center justify-between">
                      <span>👥 {project.volunteers} volunteers</span>
                      <span>💰 {project.funding}</span>
                    </div>
                  </div>

                  <div className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span>Progress</span>
                      <span>{project.progress}%</span>
                    </div>
                    <Progress value={project.progress} className="h-2" />
                    <div className="flex justify-between text-xs text-gray-500">
                      <span>{project.plantedTrees}/{project.targetTrees} trees</span>
                      <span>Due: {project.endDate}</span>
                    </div>
                  </div>

                  <Button variant="outline" size="sm" className="w-full mt-3">
                    View Project Details
                  </Button>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Events */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Calendar className="h-5 w-5 text-blue-600" />
              <span>Upcoming Events</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {upcomingEvents.map((event, index) => (
                <div key={index} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <h4 className="font-medium text-gray-900 mb-2">{event.name}</h4>
                  
                  <div className="text-sm text-gray-600 space-y-1">
                    <div className="flex items-center space-x-1">
                      <Calendar className="h-3 w-3" />
                      <span>{event.date} • {event.time}</span>
                    </div>
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{event.location}</span>
                    </div>
                  </div>

                  <div className="flex items-center justify-between mt-3">
                    <div className="text-sm">
                      <span className="text-green-600 font-medium">{event.volunteers}</span>
                      <span className="text-gray-500">/{event.maxVolunteers} volunteers</span>
                    </div>
                    <Button size="sm" className="bg-blue-600 hover:bg-blue-700">
                      Manage Event
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Impact Metrics */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Award className="h-5 w-5 text-purple-600" />
            <span>Organization Impact</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {impactMetrics.map((metric, index) => (
              <div key={index} className="text-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg">
                <div className="flex items-center justify-center mb-2">
                  <metric.icon className={`h-6 w-6 ${metric.color}`} />
                </div>
                <div className="text-2xl font-bold text-gray-900">{metric.value}</div>
                <p className="text-sm text-gray-600">{metric.label}</p>
              </div>
            ))}
          </div>
        </CardContent>
      </Card>

      {/* Project Performance */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle>Project Performance Overview</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Project</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Progress</TableHead>
                <TableHead>Volunteers</TableHead>
                <TableHead>Trees Planted</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {activeProjects.map((project) => (
                <TableRow key={project.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{project.name}</p>
                      <p className="text-sm text-muted-foreground">{project.id}</p>
                    </div>
                  </TableCell>
                  <TableCell>{project.location}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Progress value={project.progress} className="h-2 w-16" />
                      <span className="text-sm">{project.progress}%</span>
                    </div>
                  </TableCell>
                  <TableCell>{project.volunteers}</TableCell>
                  <TableCell>
                    {project.plantedTrees}/{project.targetTrees}
                  </TableCell>
                  <TableCell>
                    <Badge className="bg-green-100 text-green-800">
                      {project.status}
                    </Badge>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {/* Funding Overview */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <DollarSign className="h-5 w-5 text-emerald-600" />
            <span>Funding Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-emerald-50 rounded-lg">
              <div className="text-2xl font-bold text-emerald-700">$125,000</div>
              <p className="text-sm text-emerald-600">Total Funding Raised</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-700">$95,000</div>
              <p className="text-sm text-blue-600">Funds Deployed</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <div className="text-2xl font-bold text-orange-700">$30,000</div>
              <p className="text-sm text-orange-600">Available Balance</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}