import { Card, CardContent, CardHeader, CardTitle } from "../ui/card";
import { Badge } from "../ui/badge";
import { Button } from "../ui/button";
import { Progress } from "../ui/progress";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "../ui/table";
import { 
  Shield, 
  FileCheck, 
  AlertTriangle, 
  TrendingUp, 
  MapPin, 
  Users, 
  Coins,
  CheckCircle,
  Clock,
  Eye
} from "lucide-react";

export function GovernmentDashboard() {
  const stats = [
    {
      title: "Pending Approvals",
      value: "23",
      change: "+5 today",
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-100"
    },
    {
      title: "Verified Projects",
      value: "156",
      change: "+12 this week",
      icon: CheckCircle,
      color: "text-green-600",
      bgColor: "bg-green-100"
    },
    {
      title: "Total Area Covered",
      value: "2,847 ha",
      change: "+234 ha this month",
      icon: MapPin,
      color: "text-blue-600",
      bgColor: "bg-blue-100"
    },
    {
      title: "Active Stakeholders",
      value: "89",
      change: "+7 this week",
      icon: Users,
      color: "text-purple-600",
      bgColor: "bg-purple-100"
    }
  ];

  const pendingApprovals = [
    {
      id: "PA-001",
      project: "Mangrove Restoration - Phase 2",
      stakeholder: "Green Earth Foundation",
      type: "NGO",
      area: "120 hectares",
      location: "Sundarbans Delta",
      submittedDate: "2024-03-10",
      priority: "high"
    },
    {
      id: "PA-002",
      project: "Coastal Forest Expansion",
      stakeholder: "Local Community Group",
      type: "Community",
      area: "85 hectares",
      location: "Kerala Coast",
      submittedDate: "2024-03-12",
      priority: "medium"
    },
    {
      id: "PA-003",
      project: "Marine Sanctuary Buffer Zone",
      stakeholder: "Ocean Conservation Trust",
      type: "NGO",
      area: "200 hectares",
      location: "Tamil Nadu Coast",
      submittedDate: "2024-03-13",
      priority: "high"
    }
  ];

  const regionalProgress = [
    { region: "West Bengal", progress: 78, projects: 34, area: "892 ha" },
    { region: "Kerala", progress: 65, projects: 28, area: "743 ha" },
    { region: "Tamil Nadu", progress: 82, projects: 41, area: "1,156 ha" },
    { region: "Karnataka", progress: 45, projects: 19, area: "423 ha" },
    { region: "Goa", progress: 32, projects: 12, area: "234 ha" }
  ];

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case 'high': return 'bg-red-100 text-red-800';
      case 'medium': return 'bg-yellow-100 text-yellow-800';
      case 'low': return 'bg-green-100 text-green-800';
      default: return 'bg-gray-100 text-gray-800';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Government Dashboard
          </h1>
          <p className="text-muted-foreground mt-1">
            Monitor and approve coastal restoration projects across regions
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Badge variant="outline" className="flex items-center gap-2">
            <Shield className="h-3 w-3" />
            Administrative Access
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
        {/* Pending Approvals */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileCheck className="h-5 w-5 text-orange-600" />
              <span>Pending Approvals</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {pendingApprovals.map((approval) => (
                <div key={approval.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-medium text-gray-900">{approval.project}</h4>
                    <Badge className={getPriorityColor(approval.priority)}>
                      {approval.priority}
                    </Badge>
                  </div>
                  
                  <div className="text-sm text-gray-600 space-y-1">
                    <p><strong>Stakeholder:</strong> {approval.stakeholder} ({approval.type})</p>
                    <p><strong>Area:</strong> {approval.area}</p>
                    <p><strong>Location:</strong> {approval.location}</p>
                    <p><strong>Submitted:</strong> {approval.submittedDate}</p>
                  </div>

                  <div className="flex justify-end space-x-2 mt-3">
                    <Button variant="outline" size="sm">
                      <Eye className="h-3 w-3 mr-1" />
                      Review
                    </Button>
                    <Button size="sm" className="bg-emerald-600 hover:bg-emerald-700">
                      <CheckCircle className="h-3 w-3 mr-1" />
                      Approve
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Regional Progress */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span>Regional Progress</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {regionalProgress.map((region) => (
                <div key={region.region} className="space-y-2">
                  <div className="flex justify-between items-center">
                    <span className="font-medium text-gray-900">{region.region}</span>
                    <span className="text-sm text-gray-600">{region.progress}%</span>
                  </div>
                  <Progress value={region.progress} className="h-2" />
                  <div className="flex justify-between text-xs text-gray-500">
                    <span>{region.projects} projects</span>
                    <span>{region.area}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Policy & Compliance */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle className="flex items-center space-x-2">
            <Shield className="h-5 w-5 text-purple-600" />
            <span>Policy & Compliance Overview</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <div className="text-2xl font-bold text-green-700">98.2%</div>
              <p className="text-sm text-green-600">Compliance Rate</p>
            </div>
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <div className="text-2xl font-bold text-blue-700">156</div>
              <p className="text-sm text-blue-600">Active Permits</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <div className="text-2xl font-bold text-purple-700">12</div>
              <p className="text-sm text-purple-600">Policy Updates</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Recent Activity */}
      <Card className="border-0 shadow-md">
        <CardHeader>
          <CardTitle>Recent Government Actions</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Action</TableHead>
                <TableHead>Project</TableHead>
                <TableHead>Stakeholder</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              <TableRow>
                <TableCell>Project Approval</TableCell>
                <TableCell>Coastal Forest Revival</TableCell>
                <TableCell>Kerala Coastal Panchayat</TableCell>
                <TableCell>2024-03-15</TableCell>
                <TableCell>
                  <Badge className="bg-green-100 text-green-800">Approved</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Permit Issued</TableCell>
                <TableCell>Mangrove Restoration</TableCell>
                <TableCell>Green Earth Foundation</TableCell>
                <TableCell>2024-03-14</TableCell>
                <TableCell>
                  <Badge className="bg-blue-100 text-blue-800">Issued</Badge>
                </TableCell>
              </TableRow>
              <TableRow>
                <TableCell>Compliance Check</TableCell>
                <TableCell>Tsunami Recovery</TableCell>
                <TableCell>Tsunami Recovery NGO</TableCell>
                <TableCell>2024-03-13</TableCell>
                <TableCell>
                  <Badge className="bg-green-100 text-green-800">Passed</Badge>
                </TableCell>
              </TableRow>
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}