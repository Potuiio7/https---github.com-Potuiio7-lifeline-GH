import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { MessageSquare, PlusCircle } from "lucide-react";

const forumPosts = [
  {
    id: '1',
    author: 'Ama Serwaa',
    avatarFallback: 'AS',
    title: 'Safety Tips for Walking Alone at Night',
    content: 'Always be aware of your surroundings and let someone know your route. Holding your keys between your fingers is a good self-defense tip I learned...',
    timestamp: '2 hours ago',
    replies: 12,
  },
  {
    id: '2',
    author: 'Kofi Mensah',
    avatarFallback: 'KM',
    title: 'Experience with Ambulance Response Time in East Legon',
    content: 'I had to call an ambulance for my neighbour last week. The response was quicker than I expected, around 15 minutes. Just wanted to share a positive experience.',
    timestamp: '1 day ago',
    replies: 5,
  },
  {
    id: '3',
    author: 'Yaw Graham',
    avatarFallback: 'YG',
    title: 'Question about Fire Extinguisher Types',
    content: 'Does anyone know the best type of fire extinguisher for a small apartment kitchen? I\'m seeing powder and CO2 options.',
    timestamp: '3 days ago',
    replies: 8,
  }
];

export default function CommunityForum() {
  return (
    <section id="forum" className="bg-muted/50 py-12 md:py-24">
      <div className="container mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <div className="mb-12 text-center">
          <h2 className="font-headline text-3xl font-bold tracking-tight sm:text-4xl">Community Forum</h2>
          <p className="mt-4 max-w-2xl mx-auto text-lg text-muted-foreground">
            Share experiences, ask questions, and offer safety tips to help your community.
          </p>
          <Button className="mt-6">
            <PlusCircle className="mr-2 h-4 w-4" />
            Create New Post
          </Button>
        </div>

        <div className="space-y-6">
          {forumPosts.map((post) => (
            <Card key={post.id} className="transition-shadow duration-300 hover:shadow-lg">
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar>
                    <AvatarFallback>{post.avatarFallback}</AvatarFallback>
                  </Avatar>
                  <div>
                    <CardTitle className="text-xl">{post.title}</CardTitle>
                    <CardDescription>
                      Posted by {post.author} - <span className="text-xs">{post.timestamp}</span>
                    </CardDescription>
                  </div>
                </div>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground line-clamp-2">{post.content}</p>
              </CardContent>
              <CardFooter className="flex justify-between text-sm text-muted-foreground">
                 <Button variant="ghost" size="sm">
                    Read More & Reply
                 </Button>
                 <div className="flex items-center gap-2">
                    <MessageSquare className="h-4 w-4" />
                    <span>{post.replies} Replies</span>
                 </div>
              </CardFooter>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
