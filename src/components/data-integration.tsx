import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Progress } from "./ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { 
  Plus, 
  Smartphone, 
  Drone, 
  Satellite, 
  Camera, 
  MapPin, 
  Calendar, 
  Upload, 
  Download,
  RefreshCw,
  CheckCircle,
  AlertTriangle,
  Clock
} from "lucide-react";

export function DataIntegration() {
  const [isAddingSource, setIsAddingSource] = useState(false);

  const dataSourceStats = [
    {
      title: "Mobile Apps",
      count: "18",
      status: "active",
      icon: Smartphone,
      color: "text-green-600"
    },
    {
      title: "Drone Surveys", 
      count: "12",
      status: "active",
      icon: Drone,
      color: "text-blue-600"
    },
    {
      title: "Satellite Data",
      count: "8",
      status: "active", 
      icon: Satellite,
      color: "text-purple-600"
    },
    {
      title: "Field Cameras",
      count: "24",
      status: "active",
      icon: Camera,
      color: "text-orange-600"
    }
  ];

  const dataSources = [
    {
      id: "DS-001",
      name: "Coastal Monitoring App v2.1",
      type: "Mobile App",
      location: "Kerala Coast",
      lastSync: "2024-03-15 14:30",
      status: "synced",
      dataPoints: "1,247",
      accuracy: "94%",
      plantationId: "PL-001"
    },
    {
      id: "DS-002", 
      name: "DJI Mavic 3 - Unit Alpha",
      type: "Drone",
      location: "Sundarbans Delta",
      lastSync: "2024-03-15 12:15",
      status: "synced",
      dataPoints: "3,456",
      accuracy: "98%",
      plantationId: "PL-003"
    },
    {
      id: "DS-003",
      name: "Sentinel-2 Satellite Feed",
      type: "Satellite",
      location: "Tamil Nadu Coast",
      lastSync: "2024-03-15 10:00",
      status: "pending",
      dataPoints: "892",
      accuracy: "96%",
      plantationId: "PL-002"
    },
    {
      id: "DS-004",
      name: "Field Camera Network #7",
      type: "Field Camera",
      location: "Goa Mangroves",
      lastSync: "2024-03-14 18:45",
      status: "error",
      dataPoints: "567",
      accuracy: "92%",
      plantationId: "PL-004"
    }
  ];

  const recentData = [
    {
      timestamp: "2024-03-15 14:30",
      source: "Coastal Monitoring App",
      type: "Growth Measurement",
      plantation: "PL-001",
      value: "Tree height: 2.3m",
      coordinates: "12.0123°N, 75.0456°E"
    },
    {
      timestamp: "2024-03-15 12:15",
      source: "DJI Mavic 3",
      type: "Aerial Survey", 
      plantation: "PL-003",
      value: "Canopy coverage: 78%",
      coordinates: "22.1567°N, 88.9876°E"
    },
    {
      timestamp: "2024-03-15 10:00",
      source: "Sentinel-2",
      type: "Vegetation Index",
      plantation: "PL-002",
      value: "NDVI: 0.72",
      coordinates: "13.0456°N, 80.2789°E"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddingSource(false);
  };

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'synced':
        return <CheckCircle className="h-4 w-4 text-green-600" />;
      case 'pending':
        return <Clock className="h-4 w-4 text-yellow-600" />;
      case 'error':
        return <AlertTriangle className="h-4 w-4 text-red-600" />;
      default:
        return <RefreshCw className="h-4 w-4 text-gray-600" />;
    }
  };

  const getStatusBadge = (status: string) => {
    const variants = {
      synced: 'default',
      pending: 'secondary',
      error: 'destructive'
    } as const;
    
    return (
      <Badge variant={variants[status as keyof typeof variants] || 'secondary'}>
        {status}
      </Badge>
    );
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Data Integration Hub</h1>
          <p className="text-muted-foreground">
            Connect and manage field data from apps, drones, and IoT devices
          </p>
        </div>
        <Dialog open={isAddingSource} onOpenChange={setIsAddingSource}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Add Data Source
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Data Source</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="source-name">Source Name</Label>
                  <Input id="source-name" placeholder="Enter source name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="source-type">Source Type</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="mobile">Mobile App</SelectItem>
                      <SelectItem value="drone">Drone</SelectItem>
                      <SelectItem value="satellite">Satellite</SelectItem>
                      <SelectItem value="camera">Field Camera</SelectItem>
                      <SelectItem value="sensor">IoT Sensor</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Enter location" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="plantation">Associated Plantation</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select plantation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="PL-001">PL-001 - Mangrove Restoration</SelectItem>
                      <SelectItem value="PL-002">PL-002 - Coastal Forest Revival</SelectItem>
                      <SelectItem value="PL-003">PL-003 - Tsunami Recovery</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="api-endpoint">API Endpoint</Label>
                  <Input id="api-endpoint" placeholder="https://api.example.com/data" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="sync-frequency">Sync Frequency</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="realtime">Real-time</SelectItem>
                      <SelectItem value="hourly">Every Hour</SelectItem>
                      <SelectItem value="daily">Daily</SelectItem>
                      <SelectItem value="weekly">Weekly</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsAddingSource(false)}>
                  Cancel
                </Button>
                <Button type="submit">Add Data Source</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Data Source Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {dataSourceStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className={`h-4 w-4 ${stat.color}`} />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.count}</div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <CheckCircle className="h-3 w-3 text-green-600" />
                <span>Active sources</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Data Sources */}
        <Card>
          <CardHeader>
            <CardTitle>Connected Data Sources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {dataSources.map((source) => (
                <div key={source.id} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-2">
                      {getStatusIcon(source.status)}
                      <h4 className="font-medium">{source.name}</h4>
                    </div>
                    {getStatusBadge(source.status)}
                  </div>
                  
                  <div className="text-sm text-muted-foreground mb-3">
                    <div className="flex items-center space-x-1">
                      <MapPin className="h-3 w-3" />
                      <span>{source.location}</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <span className="text-muted-foreground">Data Points:</span>
                      <span className="ml-2 font-medium">{source.dataPoints}</span>
                    </div>
                    <div>
                      <span className="text-muted-foreground">Accuracy:</span>
                      <span className="ml-2 font-medium">{source.accuracy}</span>
                    </div>
                  </div>

                  <div className="flex justify-between items-center mt-3 text-xs text-muted-foreground">
                    <span>Last sync: {source.lastSync}</span>
                    <Button variant="ghost" size="sm">
                      <RefreshCw className="h-3 w-3 mr-1" />
                      Sync
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Recent Data */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Data Ingestion</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recentData.map((data, index) => (
                <div key={index} className="border rounded-lg p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="outline">{data.type}</Badge>
                    <span className="text-xs text-muted-foreground">{data.timestamp}</span>
                  </div>
                  
                  <p className="font-medium mb-1">{data.value}</p>
                  <p className="text-sm text-muted-foreground">{data.source}</p>
                  
                  <div className="flex justify-between items-center mt-3 text-xs">
                    <span className="text-muted-foreground">Plantation: {data.plantation}</span>
                    <span className="text-muted-foreground">{data.coordinates}</span>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Data Sources Table */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle>All Data Sources</CardTitle>
            <div className="flex space-x-2">
              <Button variant="outline" size="sm">
                <Download className="h-4 w-4 mr-2" />
                Export
              </Button>
              <Button variant="outline" size="sm">
                <Upload className="h-4 w-4 mr-2" />
                Import
              </Button>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Name</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Data Points</TableHead>
                <TableHead>Accuracy</TableHead>
                <TableHead>Last Sync</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {dataSources.map((source) => (
                <TableRow key={source.id}>
                  <TableCell className="font-mono">{source.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{source.name}</p>
                      <p className="text-sm text-muted-foreground">→ {source.plantationId}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{source.type}</Badge>
                  </TableCell>
                  <TableCell>{source.location}</TableCell>
                  <TableCell>{getStatusBadge(source.status)}</TableCell>
                  <TableCell>{source.dataPoints}</TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Progress value={parseInt(source.accuracy)} className="h-2 w-16" />
                      <span className="text-sm">{source.accuracy}</span>
                    </div>
                  </TableCell>
                  <TableCell className="text-sm">{source.lastSync}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <RefreshCw className="h-4 w-4" />
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}