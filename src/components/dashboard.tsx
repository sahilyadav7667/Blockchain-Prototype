import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Badge } from "./ui/badge";
import { Progress } from "./ui/progress";
import { TreePine, Coins, Users, Drone, Shield, TrendingUp } from "lucide-react";

export function Dashboard() {
  const metrics = [
    {
      title: "Total Plantations",
      value: "12,847",
      change: "+23%",
      icon: TreePine,
      color: "text-green-600"
    },
    {
      title: "Carbon Credits Issued",
      value: "89,234 CCT",
      change: "+18%",
      icon: Coins,
      color: "text-blue-600"
    },
    {
      title: "Active Stakeholders",
      value: "156",
      change: "+12%",
      icon: Users,
      color: "text-purple-600"
    },
    {
      title: "Data Sources",
      value: "42",
      change: "+8%",
      icon: Drone,
      color: "text-orange-600"
    }
  ];

  const recentActivity = [
    {
      id: "0x1a2b3c",
      action: "Plantation Verified",
      location: "Kerala Coast - Sector 7",
      timestamp: "2 hours ago",
      status: "confirmed"
    },
    {
      id: "0x4d5e6f",
      action: "Carbon Credits Minted",
      location: "Tamil Nadu - Mangrove Area 3",
      timestamp: "4 hours ago",
      status: "confirmed"
    },
    {
      id: "0x7g8h9i",
      action: "New NGO Onboarded",
      location: "Green Earth Foundation",
      timestamp: "6 hours ago",
      status: "pending"
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Coastal Restoration Registry</h1>
          <p className="text-muted-foreground">
            Blockchain-powered plantation tracking and carbon credit management
          </p>
        </div>
        <Badge variant="outline" className="flex items-center gap-2">
          <Shield className="h-4 w-4" />
          Blockchain Verified
        </Badge>
      </div>

      {/* Metrics Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {metrics.map((metric) => (
          <Card key={metric.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{metric.title}</CardTitle>
              <metric.icon className={`h-4 w-4 ${metric.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{metric.value}</div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3" />
                <span>{metric.change} from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Regional Progress */}
        <Card>
          <CardHeader>
            <CardTitle>Regional Restoration Progress</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Kerala Coastal Belt</span>
                <span>78%</span>
              </div>
              <Progress value={78} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Tamil Nadu Mangroves</span>
                <span>65%</span>
              </div>
              <Progress value={65} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Karnataka Coast</span>
                <span>45%</span>
              </div>
              <Progress value={45} className="h-2" />
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span>Goa Restoration</span>
                <span>32%</span>
              </div>
              <Progress value={32} className="h-2" />
            </div>
          </CardContent>
        </Card>

        {/* Recent Blockchain Activity */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Blockchain Activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentActivity.map((activity) => (
                <div key={activity.id} className="flex items-center justify-between">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.location}</p>
                  </div>
                  <div className="text-right">
                    <Badge variant={activity.status === 'confirmed' ? 'default' : 'secondary'}>
                      {activity.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{activity.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}