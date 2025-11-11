import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Textarea } from "./ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "./ui/tabs";
import { Plus, Building2, Users, MapPin, Shield, CheckCircle, Clock, AlertCircle } from "lucide-react";

export function StakeholderOnboarding() {
  const [isOnboarding, setIsOnboarding] = useState(false);
  const [selectedType, setSelectedType] = useState("");

  const stakeholderTypes = [
    {
      id: "ngo",
      title: "NGO",
      description: "Non-governmental organizations focused on environmental conservation",
      icon: Building2,
      color: "text-green-600"
    },
    {
      id: "community",
      title: "Local Community",
      description: "Local communities participating in restoration efforts",
      icon: Users,
      color: "text-blue-600"
    },
    {
      id: "panchayat",
      title: "Coastal Panchayat",
      description: "Local government bodies managing coastal areas",
      icon: MapPin,
      color: "text-purple-600"
    }
  ];

  const stakeholders = [
    {
      id: "STK-001",
      name: "Green Earth Foundation",
      type: "NGO",
      location: "Mumbai, Maharashtra",
      status: "verified",
      joinDate: "2024-01-15",
      projects: 5,
      carbonCredits: "12,340 CCT",
      walletAddress: "0x1a2b3c4d5e6f7890",
      verification: "KYC Completed"
    },
    {
      id: "STK-002",
      name: "Kochi Coastal Panchayat",
      type: "Panchayat",
      location: "Kochi, Kerala",
      status: "verified",
      joinDate: "2024-02-10",
      projects: 3,
      carbonCredits: "8,920 CCT",
      walletAddress: "0x9876543210fedcba",
      verification: "Government Verified"
    },
    {
      id: "STK-003",
      name: "Sundarbans Community Group",
      type: "Community",
      location: "Sundarbans, West Bengal",
      status: "pending",
      joinDate: "2024-03-05",
      projects: 1,
      carbonCredits: "2,150 CCT",
      walletAddress: "0xabcdef1234567890",
      verification: "Documents Under Review"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsOnboarding(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Stakeholder Onboarding</h1>
          <p className="text-muted-foreground">
            Onboard NGOs, communities, and coastal panchayats to the blockchain registry
          </p>
        </div>
        <Dialog open={isOnboarding} onOpenChange={setIsOnboarding}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Onboard New Stakeholder
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Onboard New Stakeholder</DialogTitle>
            </DialogHeader>
            <Tabs value={selectedType} onValueChange={setSelectedType} className="w-full">
              <TabsList className="grid grid-cols-3 w-full">
                <TabsTrigger value="ngo">NGO</TabsTrigger>
                <TabsTrigger value="community">Community</TabsTrigger>
                <TabsTrigger value="panchayat">Panchayat</TabsTrigger>
              </TabsList>
              
              <TabsContent value="ngo" className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ngo-name">Organization Name</Label>
                      <Input id="ngo-name" placeholder="Enter NGO name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ngo-registration">Registration Number</Label>
                      <Input id="ngo-registration" placeholder="NGO registration number" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="ngo-location">Primary Location</Label>
                      <Input id="ngo-location" placeholder="City, State" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="ngo-wallet">Wallet Address</Label>
                      <Input id="ngo-wallet" placeholder="0x..." />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ngo-focus">Focus Area</Label>
                    <Select>
                      <SelectTrigger>
                        <SelectValue placeholder="Select focus area" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="mangrove">Mangrove Restoration</SelectItem>
                        <SelectItem value="coastal">Coastal Forest</SelectItem>
                        <SelectItem value="marine">Marine Conservation</SelectItem>
                        <SelectItem value="biodiversity">Biodiversity Protection</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="ngo-description">Mission Statement</Label>
                    <Textarea id="ngo-description" placeholder="Describe your organization's mission..." />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsOnboarding(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Submit for Verification</Button>
                  </div>
                </form>
              </TabsContent>

              <TabsContent value="community" className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="community-name">Community Name</Label>
                      <Input id="community-name" placeholder="Enter community name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="community-leader">Community Leader</Label>
                      <Input id="community-leader" placeholder="Leader name" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="community-location">Location</Label>
                      <Input id="community-location" placeholder="Village, District, State" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="community-wallet">Wallet Address</Label>
                      <Input id="community-wallet" placeholder="0x..." />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="community-size">Community Size</Label>
                      <Input id="community-size" type="number" placeholder="Number of members" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="community-contact">Contact Number</Label>
                      <Input id="community-contact" placeholder="Phone number" />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="community-activities">Planned Activities</Label>
                    <Textarea id="community-activities" placeholder="Describe planned restoration activities..." />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsOnboarding(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Submit for Verification</Button>
                  </div>
                </form>
              </TabsContent>

              <TabsContent value="panchayat" className="space-y-4">
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="panchayat-name">Panchayat Name</Label>
                      <Input id="panchayat-name" placeholder="Enter panchayat name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="panchayat-code">Panchayat Code</Label>
                      <Input id="panchayat-code" placeholder="Official panchayat code" />
                    </div>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="panchayat-district">District</Label>
                      <Input id="panchayat-district" placeholder="District name" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="panchayat-state">State</Label>
                      <Input id="panchayat-state" placeholder="State name" />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                      <Label htmlFor="panchayat-sarpanch">Sarpanch Name</Label>
                      <Input id="panchayat-sarpanch" placeholder="Current sarpanch" />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="panchayat-wallet">Official Wallet</Label>
                      <Input id="panchayat-wallet" placeholder="0x..." />
                    </div>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="panchayat-coastal">Coastal Area Details</Label>
                    <Textarea id="panchayat-coastal" placeholder="Describe the coastal areas under jurisdiction..." />
                  </div>

                  <div className="flex justify-end space-x-2">
                    <Button type="button" variant="outline" onClick={() => setIsOnboarding(false)}>
                      Cancel
                    </Button>
                    <Button type="submit">Submit for Verification</Button>
                  </div>
                </form>
              </TabsContent>
            </Tabs>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stakeholder Types */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {stakeholderTypes.map((type) => (
          <Card key={type.id} className="hover:shadow-md transition-shadow">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <type.icon className={`h-6 w-6 mr-3 ${type.color}`} />
              <CardTitle className="text-lg">{type.title}</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-muted-foreground">{type.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Stakeholders Table */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Stakeholders</CardTitle>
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
                <TableHead>Projects</TableHead>
                <TableHead>Carbon Credits</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {stakeholders.map((stakeholder) => (
                <TableRow key={stakeholder.id}>
                  <TableCell className="font-mono">{stakeholder.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{stakeholder.name}</p>
                      <p className="text-sm text-muted-foreground font-mono">{stakeholder.walletAddress}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant="outline">{stakeholder.type}</Badge>
                  </TableCell>
                  <TableCell>{stakeholder.location}</TableCell>
                  <TableCell>
                    <Badge variant={stakeholder.status === 'verified' ? 'default' : 'secondary'}>
                      {stakeholder.status === 'verified' ? (
                        <>
                          <CheckCircle className="h-3 w-3 mr-1" />
                          Verified
                        </>
                      ) : (
                        <>
                          <Clock className="h-3 w-3 mr-1" />
                          Pending
                        </>
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell>{stakeholder.projects}</TableCell>
                  <TableCell>{stakeholder.carbonCredits}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <Shield className="h-4 w-4 mr-1" />
                      Verify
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