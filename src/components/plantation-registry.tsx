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
import { Plus, MapPin, Calendar, Verified, ExternalLink } from "lucide-react";

export function PlantationRegistry() {
  const [isAddingNew, setIsAddingNew] = useState(false);

  const plantations = [
    {
      id: "PL-001",
      name: "Mangrove Restoration Project",
      location: "Sundarbans, West Bengal",
      area: "150 hectares",
      species: "Rhizophora mucronata",
      plantedDate: "2024-03-15",
      verificationStatus: "verified",
      carbonCredits: "2,340 CCT",
      stakeholder: "Bengal Green Initiative",
      blockchainHash: "0x1a2b3c4d5e6f7890"
    },
    {
      id: "PL-002", 
      name: "Coastal Forest Revival",
      location: "Kochi, Kerala",
      area: "89 hectares",
      species: "Casuarina equisetifolia",
      plantedDate: "2024-02-20",
      verificationStatus: "pending",
      carbonCredits: "1,780 CCT",
      stakeholder: "Kerala Coastal Panchayat",
      blockchainHash: "0x9876543210fedcba"
    },
    {
      id: "PL-003",
      name: "Tsunami Recovery Plantation",
      location: "Chennai, Tamil Nadu", 
      area: "220 hectares",
      species: "Avicennia marina",
      plantedDate: "2024-01-10",
      verificationStatus: "verified",
      carbonCredits: "4,560 CCT",
      stakeholder: "Tsunami Recovery NGO",
      blockchainHash: "0xabcdef1234567890"
    }
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAddingNew(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Plantation Registry</h1>
          <p className="text-muted-foreground">
            Immutable record of coastal plantation and restoration activities
          </p>
        </div>
        <Dialog open={isAddingNew} onOpenChange={setIsAddingNew}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="h-4 w-4 mr-2" />
              Register New Plantation
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Register New Plantation</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="name">Project Name</Label>
                  <Input id="name" placeholder="Enter project name" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" placeholder="Enter location" />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="area">Area (hectares)</Label>
                  <Input id="area" type="number" placeholder="Enter area" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="species">Primary Species</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select species" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="rhizophora">Rhizophora mucronata</SelectItem>
                      <SelectItem value="avicennia">Avicennia marina</SelectItem>
                      <SelectItem value="casuarina">Casuarina equisetifolia</SelectItem>
                      <SelectItem value="phoenix">Phoenix paludosa</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <Label htmlFor="planted-date">Planting Date</Label>
                  <Input id="planted-date" type="date" />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="stakeholder">Stakeholder</Label>
                  <Select>
                    <SelectTrigger>
                      <SelectValue placeholder="Select stakeholder type" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="ngo">NGO</SelectItem>
                      <SelectItem value="panchayat">Coastal Panchayat</SelectItem>
                      <SelectItem value="community">Local Community</SelectItem>
                      <SelectItem value="government">Government Agency</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="description">Project Description</Label>
                <Textarea id="description" placeholder="Describe the plantation project..." />
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsAddingNew(false)}>
                  Cancel
                </Button>
                <Button type="submit">Register on Blockchain</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Registry Table */}
      <Card>
        <CardHeader>
          <CardTitle>Registered Plantations</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>ID</TableHead>
                <TableHead>Project Name</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Area</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Carbon Credits</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {plantations.map((plantation) => (
                <TableRow key={plantation.id}>
                  <TableCell className="font-mono">{plantation.id}</TableCell>
                  <TableCell>
                    <div>
                      <p className="font-medium">{plantation.name}</p>
                      <p className="text-sm text-muted-foreground">{plantation.species}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <MapPin className="h-4 w-4 mr-1 text-muted-foreground" />
                      {plantation.location}
                    </div>
                  </TableCell>
                  <TableCell>{plantation.area}</TableCell>
                  <TableCell>
                    <Badge variant={plantation.verificationStatus === 'verified' ? 'default' : 'secondary'}>
                      {plantation.verificationStatus === 'verified' ? (
                        <>
                          <Verified className="h-3 w-3 mr-1" />
                          Verified
                        </>
                      ) : (
                        'Pending'
                      )}
                    </Badge>
                  </TableCell>
                  <TableCell>{plantation.carbonCredits}</TableCell>
                  <TableCell>
                    <Button variant="ghost" size="sm">
                      <ExternalLink className="h-4 w-4 mr-1" />
                      View on Chain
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