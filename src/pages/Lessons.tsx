import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { BookOpen, Video, FileText, Play } from 'lucide-react';

interface Lesson {
  id: string;
  title: string;
  type: 'video' | 'pdf' | 'text';
  duration?: string;
  description: string;
  month: 1 | 2 | 3;
}

const mockLessons: Lesson[] = [
  { id: '1', title: 'Understanding Your Financial Situation', type: 'video', duration: '15 min', description: 'Learn how to assess your current financial state', month: 1 },
  { id: '2', title: 'Creating Your First Budget', type: 'pdf', description: 'Step-by-step guide to budget creation', month: 1 },
  { id: '3', title: 'Emergency Fund Basics', type: 'text', description: 'Why you need an emergency fund and how to build one', month: 1 },
  { id: '4', title: 'Debt Snowball vs Avalanche', type: 'video', duration: '20 min', description: 'Compare debt payoff strategies', month: 2 },
  { id: '5', title: 'Smart Savings Strategies', type: 'pdf', description: 'Advanced techniques for saving money', month: 2 },
  { id: '6', title: 'Investment Fundamentals', type: 'video', duration: '25 min', description: 'Introduction to investing for beginners', month: 3 },
  { id: '7', title: 'Building Long-term Wealth', type: 'text', description: 'Strategies for sustainable financial growth', month: 3 },
];

export default function Lessons() {
  const [selectedLesson, setSelectedLesson] = useState<Lesson | null>(null);

  const getLessonIcon = (type: string) => {
    switch (type) {
      case 'video':
        return <Video className="h-5 w-5" />;
      case 'pdf':
        return <FileText className="h-5 w-5" />;
      case 'text':
        return <BookOpen className="h-5 w-5" />;
      default:
        return <BookOpen className="h-5 w-5" />;
    }
  };

  const getLessonsByMonth = (month: 1 | 2 | 3) => {
    return mockLessons.filter((lesson) => lesson.month === month);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Lessons Library</h1>

        <Tabs defaultValue="month1" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="month1">Month 1</TabsTrigger>
            <TabsTrigger value="month2">Month 2</TabsTrigger>
            <TabsTrigger value="month3">Month 3</TabsTrigger>
          </TabsList>

          <TabsContent value="month1">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getLessonsByMonth(1).map((lesson) => (
                <Card key={lesson.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedLesson(lesson)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        {getLessonIcon(lesson.type)}
                        <Badge variant={lesson.type === 'video' ? 'default' : 'secondary'}>
                          {lesson.type.toUpperCase()}
                        </Badge>
                      </div>
                      {lesson.duration && (
                        <span className="text-sm text-gray-500">{lesson.duration}</span>
                      )}
                    </div>
                    <CardTitle className="mt-4">{lesson.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">{lesson.description}</p>
                    <Button className="w-full mt-4" variant="outline">
                      <Play className="h-4 w-4 mr-2" />
                      Start Lesson
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="month2">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getLessonsByMonth(2).map((lesson) => (
                <Card key={lesson.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedLesson(lesson)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        {getLessonIcon(lesson.type)}
                        <Badge variant={lesson.type === 'video' ? 'default' : 'secondary'}>
                          {lesson.type.toUpperCase()}
                        </Badge>
                      </div>
                      {lesson.duration && (
                        <span className="text-sm text-gray-500">{lesson.duration}</span>
                      )}
                    </div>
                    <CardTitle className="mt-4">{lesson.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">{lesson.description}</p>
                    <Button className="w-full mt-4" variant="outline">
                      <Play className="h-4 w-4 mr-2" />
                      Start Lesson
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="month3">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {getLessonsByMonth(3).map((lesson) => (
                <Card key={lesson.id} className="hover:shadow-lg transition-shadow cursor-pointer" onClick={() => setSelectedLesson(lesson)}>
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <div className="flex items-center space-x-2">
                        {getLessonIcon(lesson.type)}
                        <Badge variant={lesson.type === 'video' ? 'default' : 'secondary'}>
                          {lesson.type.toUpperCase()}
                        </Badge>
                      </div>
                      {lesson.duration && (
                        <span className="text-sm text-gray-500">{lesson.duration}</span>
                      )}
                    </div>
                    <CardTitle className="mt-4">{lesson.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-gray-600">{lesson.description}</p>
                    <Button className="w-full mt-4" variant="outline">
                      <Play className="h-4 w-4 mr-2" />
                      Start Lesson
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>

        {/* Lesson Detail Placeholder */}
        {selectedLesson && (
          <Card className="mt-8">
            <CardHeader>
              <CardTitle>Lesson Preview</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="bg-gray-100 rounded-lg p-8 text-center">
                <p className="text-gray-600">Lesson content for "{selectedLesson.title}" will be displayed here</p>
                <Button className="mt-4" onClick={() => setSelectedLesson(null)}>
                  Close Preview
                </Button>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
