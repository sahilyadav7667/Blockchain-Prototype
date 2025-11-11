import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Input } from "./ui/input";
import { Label } from "./ui/label";
import { Badge } from "./ui/badge";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "./ui/table";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "./ui/dialog";
import { Progress } from "./ui/progress";
import { Coins, TrendingUp, ArrowUpRight, ArrowDownRight, Zap, Calculator } from "lucide-react";

export function CarbonCredits() {
  const [isMinting, setIsMinting] = useState(false);

  const creditStats = [
    {
      title: "Total Credits Issued",
      value: "124,567 CCT",
      change: "+15%",
      icon: Coins
    },
    {
      title: "Active Credits",
      value: "89,234 CCT",
      change: "+8%", 
      icon: Zap
    },
    {
      title: "Credits Traded",
      value: "35,333 CCT",
      change: "+23%",
      icon: TrendingUp
    },
    {
      title: "Carbon Offset",
      value: "12,456 tons CO2",
      change: "+18%",
      icon: Calculator
    }
  ];

  const transactions = [
    {
      id: "TX-001",
      type: "mint",
      amount: "2,340 CCT",
      plantation: "PL-001",
      recipient: "0x742d35...c9f8",
      timestamp: "2024-03-15 14:30",
      txHash: "0x1a2b3c4d5e6f7890",
      status: "confirmed"
    },
    {
      id: "TX-002",
      type: "transfer",
      amount: "500 CCT",
      plantation: "PL-001",
      recipient: "0x8f3e2d...1a7b",
      timestamp: "2024-03-14 09:15",
      txHash: "0x9876543210fedcba",
      status: "confirmed"
    },
    {
      id: "TX-003",
      type: "mint",
      amount: "1,780 CCT",
      plantation: "PL-002",
      recipient: "0x5c9f8e...2d3a",
      timestamp: "2024-03-13 16:45",
      txHash: "0xabcdef1234567890",
      status: "pending"
    }
  ];

  const creditPortfolio = [
    {
      plantation: "Mangrove Restoration Project",
      location: "Sundarbans, West Bengal",
      totalCredits: "2,340 CCT",
      availableCredits: "1,840 CCT",
      tradedCredits: "500 CCT",
      verificationDate: "2024-03-15",
      carbonOffset: "234 tons CO2"
    },
    {
      plantation: "Coastal Forest Revival",
      location: "Kochi, Kerala", 
      totalCredits: "1,780 CCT",
      availableCredits: "1,780 CCT",
      tradedCredits: "0 CCT",
      verificationDate: "2024-02-20",
      carbonOffset: "178 tons CO2"
    }
  ];

  const handleMintSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsMinting(false);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="mb-2">Carbon Credit Management</h1>
          <p className="text-muted-foreground">
            Smart contract-based carbon credit tokenization and trading
          </p>
        </div>
        <Dialog open={isMinting} onOpenChange={setIsMinting}>
          <DialogTrigger asChild>
            <Button>
              <Coins className="h-4 w-4 mr-2" />
              Mint New Credits
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <DialogTitle>Mint Carbon Credits</DialogTitle>
            </DialogHeader>
            <form onSubmit={handleMintSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="plantation-id">Plantation ID</Label>
                <Input id="plantation-id" placeholder="PL-XXX" />
              </div>
              
              <div className="space-y-2">
                <Label htmlFor="carbon-offset">Carbon Offset (tons CO2)</Label>
                <Input id="carbon-offset" type="number" placeholder="Enter CO2 offset" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="recipient">Recipient Address</Label>
                <Input id="recipient" placeholder="0x..." />
              </div>

              <div className="bg-muted p-4 rounded-lg">
                <div className="flex justify-between text-sm">
                  <span>Estimated Credits:</span>
                  <span className="font-medium">2,340 CCT</span>
                </div>
                <div className="flex justify-between text-sm">
                  <span>Gas Fee:</span>
                  <span className="font-medium">0.015 ETH</span>
                </div>
              </div>

              <div className="flex justify-end space-x-2">
                <Button type="button" variant="outline" onClick={() => setIsMinting(false)}>
                  Cancel
                </Button>
                <Button type="submit">Mint Credits</Button>
              </div>
            </form>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {creditStats.map((stat) => (
          <Card key={stat.title}>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">{stat.title}</CardTitle>
              <stat.icon className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">{stat.value}</div>
              <div className="flex items-center space-x-2 text-xs text-muted-foreground">
                <TrendingUp className="h-3 w-3" />
                <span>{stat.change} from last month</span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Credit Portfolio */}
        <Card>
          <CardHeader>
            <CardTitle>Credit Portfolio</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {creditPortfolio.map((item, index) => (
              <div key={index} className="border rounded-lg p-4">
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-medium">{item.plantation}</h4>
                  <Badge variant="outline">{item.totalCredits}</Badge>
                </div>
                <p className="text-sm text-muted-foreground mb-3">{item.location}</p>
                
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span>Available</span>
                    <span>{item.availableCredits}</span>
                  </div>
                  <Progress 
                    value={(parseInt(item.availableCredits) / parseInt(item.totalCredits)) * 100} 
                    className="h-2" 
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Traded: {item.tradedCredits}</span>
                    <span>CO2: {item.carbonOffset}</span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Recent Transactions */}
        <Card>
          <CardHeader>
            <CardTitle>Recent Transactions</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {transactions.map((tx) => (
                <div key={tx.id} className="flex items-center justify-between p-3 border rounded-lg">
                  <div className="flex items-center space-x-3">
                    <div className={`p-2 rounded-full ${
                      tx.type === 'mint' ? 'bg-green-100 text-green-600' : 'bg-blue-100 text-blue-600'
                    }`}>
                      {tx.type === 'mint' ? (
                        <ArrowUpRight className="h-4 w-4" />
                      ) : (
                        <ArrowDownRight className="h-4 w-4" />
                      )}
                    </div>
                    <div>
                      <p className="font-medium">{tx.type === 'mint' ? 'Minted' : 'Transferred'}</p>
                      <p className="text-sm text-muted-foreground">{tx.amount}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <Badge variant={tx.status === 'confirmed' ? 'default' : 'secondary'}>
                      {tx.status}
                    </Badge>
                    <p className="text-xs text-muted-foreground mt-1">{tx.timestamp}</p>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Transaction History Table */}
      <Card>
        <CardHeader>
          <CardTitle>Transaction History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>TX ID</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Plantation</TableHead>
                <TableHead>Recipient</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Timestamp</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {transactions.map((tx) => (
                <TableRow key={tx.id}>
                  <TableCell className="font-mono">{tx.id}</TableCell>
                  <TableCell>
                    <Badge variant={tx.type === 'mint' ? 'default' : 'secondary'}>
                      {tx.type}
                    </Badge>
                  </TableCell>
                  <TableCell className="font-medium">{tx.amount}</TableCell>
                  <TableCell>{tx.plantation}</TableCell>
                  <TableCell className="font-mono">{tx.recipient}</TableCell>
                  <TableCell>
                    <Badge variant={tx.status === 'confirmed' ? 'default' : 'secondary'}>
                      {tx.status}
                    </Badge>
                  </TableCell>
                  <TableCell>{tx.timestamp}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}