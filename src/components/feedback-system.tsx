import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "./ui/card";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "./ui/select";
import { Badge } from "./ui/badge";
import { Avatar, AvatarFallback } from "./ui/avatar";
import { 
  MessageSquare, 
  Star, 
  Send, 
  Filter,
  ThumbsUp,
  ThumbsDown,
  Shield,
  Users,
  User,
  Coins,
  ExternalLink
} from "lucide-react";
import { toast } from "sonner@2.0.3";

interface FeedbackItem {
  id: string;
  author: string;
  role: 'government' | 'ngo' | 'citizen' | 'investor';
  targetRole: 'government' | 'ngo' | 'citizen' | 'investor';
  rating: number;
  comment: string;
  category: string;
  timestamp: string;
  helpful: number;
  notHelpful: number;
}

const roleConfig = {
  government: { 
    label: "Government", 
    color: "bg-blue-100 text-blue-800", 
    icon: Shield,
    description: "Policy oversight and project approvals"
  },
  citizen: { 
    label: "Citizen", 
    color: "bg-green-100 text-green-800", 
    icon: User,
    description: "Community participation and carbon purchases"
  },
  ngo: { 
    label: "NGO", 
    color: "bg-purple-100 text-purple-800", 
    icon: Users,
    description: "Project management and carbon credit generation"
  },
  investor: { 
    label: "Investor", 
    color: "bg-orange-100 text-orange-800", 
    icon: Coins,
    description: "Professional trading and investment analysis"
  }
};

export function FeedbackSystem() {
  const [selectedTargetRole, setSelectedTargetRole] = useState<string>("");
  const [rating, setRating] = useState<number>(0);
  const [comment, setComment] = useState("");
  const [category, setCategory] = useState("");
  const [filterRole, setFilterRole] = useState<string>("all");

  // Mock feedback data
  const [feedback] = useState<FeedbackItem[]>([
    {
      id: "1",
      author: "Rajesh Kumar",
      role: "citizen",
      targetRole: "government",
      rating: 4,
      comment: "The approval process has improved significantly. More transparency would be appreciated.",
      category: "Process Efficiency",
      timestamp: "2024-03-15",
      helpful: 12,
      notHelpful: 2
    },
    {
      id: "2",
      author: "Green Earth Foundation",
      role: "ngo",
      targetRole: "citizen",
      rating: 5,
      comment: "Great community engagement in our restoration projects. Citizens are very supportive.",
      category: "Community Support",
      timestamp: "2024-03-14",
      helpful: 8,
      notHelpful: 1
    },
    {
      id: "3",
      author: "Investment Capital Ltd",
      role: "investor",
      targetRole: "ngo",
      rating: 3,
      comment: "Need better documentation and verification processes for carbon credit generation.",
      category: "Documentation",
      timestamp: "2024-03-13",
      helpful: 15,
      notHelpful: 3
    }
  ]);

  const handleSubmitFeedback = () => {
    if (!selectedTargetRole || rating === 0 || !comment || !category) {
      toast.error("Please fill in all required fields");
      return;
    }

    toast.success("Feedback submitted successfully!");
    
    // Reset form
    setSelectedTargetRole("");
    setRating(0);
    setComment("");
    setCategory("");
  };

  const renderStars = (rating: number, interactive: boolean = false, onStarClick?: (star: number) => void) => {
    return (
      <div className="flex space-x-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`h-5 w-5 ${
              star <= rating
                ? "text-yellow-400 fill-yellow-400"
                : "text-gray-300"
            } ${interactive ? "cursor-pointer hover:text-yellow-400" : ""}`}
            onClick={interactive && onStarClick ? () => onStarClick(star) : undefined}
          />
        ))}
      </div>
    );
  };

  const filteredFeedback = feedback.filter(item => 
    filterRole === "all" || item.targetRole === filterRole
  );

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
            Feedback System
          </h1>
          <p className="text-muted-foreground mt-1">
            Share your experience and feedback with different stakeholder groups
          </p>
        </div>
        <Badge variant="outline" className="flex items-center gap-2">
          <MessageSquare className="h-3 w-3" />
          Community Feedback
        </Badge>
      </div>

      {/* Role Information Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {Object.entries(roleConfig).map(([role, config]) => (
          <Card key={role} className="border-0 shadow-md hover:shadow-lg transition-all duration-300 group">
            <CardContent className="p-4">
              <div className="flex items-center space-x-3 mb-3">
                <div className={`p-2 rounded-lg ${config.color.split(' ')[0]}`}>
                  <config.icon className={`h-5 w-5 ${config.color.split(' ')[1]?.replace('text-', 'text-')}`} />
                </div>
                <div>
                  <h3 className="font-semibold">{config.label}</h3>
                  <Badge className={`${config.color} border-0 text-xs`}>
                    Active
                  </Badge>
                </div>
              </div>
              <p className="text-sm text-gray-600">{config.description}</p>
              <Button 
                variant="ghost" 
                size="sm" 
                className="mt-3 w-full group-hover:bg-emerald-50 transition-colors"
              >
                <ExternalLink className="h-3 w-3 mr-2" />
                View Profile
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Submit Feedback */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <MessageSquare className="h-5 w-5 text-emerald-600" />
              <span>Submit Feedback</span>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div>
              <label className="text-sm font-medium mb-2 block">
                Target Role <span className="text-red-500">*</span>
              </label>
              <Select value={selectedTargetRole} onValueChange={setSelectedTargetRole}>
                <SelectTrigger>
                  <SelectValue placeholder="Select who you want to give feedback to" />
                </SelectTrigger>
                <SelectContent>
                  {Object.entries(roleConfig).map(([role, config]) => (
                    <SelectItem key={role} value={role}>
                      <div className="flex items-center space-x-2">
                        <config.icon className="h-4 w-4" />
                        <span>{config.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Category <span className="text-red-500">*</span>
              </label>
              <Select value={category} onValueChange={setCategory}>
                <SelectTrigger>
                  <SelectValue placeholder="Select feedback category" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="Process Efficiency">Process Efficiency</SelectItem>
                  <SelectItem value="Communication">Communication</SelectItem>
                  <SelectItem value="Documentation">Documentation</SelectItem>
                  <SelectItem value="Community Support">Community Support</SelectItem>
                  <SelectItem value="Technical Issues">Technical Issues</SelectItem>
                  <SelectItem value="User Experience">User Experience</SelectItem>
                  <SelectItem value="Other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Rating <span className="text-red-500">*</span>
              </label>
              {renderStars(rating, true, setRating)}
            </div>

            <div>
              <label className="text-sm font-medium mb-2 block">
                Comments <span className="text-red-500">*</span>
              </label>
              <Textarea
                placeholder="Share your detailed feedback..."
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                rows={4}
                className="resize-none"
              />
            </div>

            <Button 
              onClick={handleSubmitFeedback}
              className="w-full bg-emerald-600 hover:bg-emerald-700"
            >
              <Send className="h-4 w-4 mr-2" />
              Submit Feedback
            </Button>
          </CardContent>
        </Card>

        {/* Recent Feedback */}
        <Card className="border-0 shadow-md">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Filter className="h-5 w-5 text-blue-600" />
                <span>Recent Feedback</span>
              </div>
              <Select value={filterRole} onValueChange={setFilterRole}>
                <SelectTrigger className="w-32">
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Roles</SelectItem>
                  {Object.entries(roleConfig).map(([role, config]) => (
                    <SelectItem key={role} value={role}>
                      {config.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4 max-h-96 overflow-y-auto">
              {filteredFeedback.map((item) => (
                <div key={item.id} className="border rounded-lg p-4 hover:bg-gray-50 transition-colors">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center space-x-3">
                      <Avatar className="h-8 w-8">
                        <AvatarFallback className="bg-gradient-to-r from-emerald-500 to-teal-600 text-white text-xs">
                          {item.author.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="font-medium text-sm">{item.author}</p>
                        <div className="flex items-center space-x-2">
                          <Badge className={`${roleConfig[item.role].color} border-0 text-xs`}>
                            {roleConfig[item.role].label}
                          </Badge>
                          <span className="text-xs text-gray-500">→</span>
                          <Badge className={`${roleConfig[item.targetRole].color} border-0 text-xs`}>
                            {roleConfig[item.targetRole].label}
                          </Badge>
                        </div>
                      </div>
                    </div>
                    <div className="text-right">
                      {renderStars(item.rating)}
                      <p className="text-xs text-gray-500 mt-1">{item.timestamp}</p>
                    </div>
                  </div>

                  <div className="mb-3">
                    <Badge variant="outline" className="text-xs mb-2">
                      {item.category}
                    </Badge>
                    <p className="text-sm text-gray-700">{item.comment}</p>
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-4">
                      <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-green-600 transition-colors">
                        <ThumbsUp className="h-3 w-3" />
                        <span>{item.helpful}</span>
                      </button>
                      <button className="flex items-center space-x-1 text-xs text-gray-500 hover:text-red-600 transition-colors">
                        <ThumbsDown className="h-3 w-3" />
                        <span>{item.notHelpful}</span>
                      </button>
                    </div>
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