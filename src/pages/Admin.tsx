import { useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Users, Upload, Download, FileText, Video } from 'lucide-react';

interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  currentMonth: number;
  joinDate: string;
}

const mockUsers: User[] = [
  { id: '1', name: 'John Doe', email: 'john@example.com', phone: '555-0101', currentMonth: 1, joinDate: '2024-01-15' },
  { id: '2', name: 'Jane Smith', email: 'jane@example.com', phone: '555-0102', currentMonth: 2, joinDate: '2024-01-10' },
  { id: '3', name: 'Bob Johnson', email: 'bob@example.com', phone: '555-0103', currentMonth: 1, joinDate: '2024-01-20' },
];

export default function Admin() {
  const [users] = useState<User[]>(mockUsers);
  const [lessonTitle, setLessonTitle] = useState('');
  const [lessonType, setLessonType] = useState('video');
  const [lessonMonth, setLessonMonth] = useState('1');

  const handleUploadLesson = () => {
    if (lessonTitle) {
      alert(`Lesson "${lessonTitle}" uploaded successfully!`);
      setLessonTitle('');
    }
  };

  const handleDownloadReport = (reportType: string) => {
    alert(`Downloading ${reportType} report...`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-8">Admin Panel</h1>

        <Tabs defaultValue="users" className="space-y-6">
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="users">
              <Users className="h-4 w-4 mr-2" />
              Users
            </TabsTrigger>
            <TabsTrigger value="lessons">
              <Upload className="h-4 w-4 mr-2" />
              Lessons
            </TabsTrigger>
            <TabsTrigger value="reports">
              <Download className="h-4 w-4 mr-2" />
              Reports
            </TabsTrigger>
          </TabsList>

          {/* Users Tab */}
          <TabsContent value="users">
            <Card>
              <CardHeader>
                <CardTitle>User Management</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="rounded-md border">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>Name</TableHead>
                        <TableHead>Email</TableHead>
                        <TableHead>Phone</TableHead>
                        <TableHead>Current Month</TableHead>
                        <TableHead>Join Date</TableHead>
                        <TableHead>Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {users.map((user) => (
                        <TableRow key={user.id}>
                          <TableCell className="font-medium">{user.name}</TableCell>
                          <TableCell>{user.email}</TableCell>
                          <TableCell>{user.phone}</TableCell>
                          <TableCell>
                            <span className="px-2 py-1 bg-blue-100 text-blue-800 rounded-full text-sm">
                              Month {user.currentMonth}
                            </span>
                          </TableCell>
                          <TableCell>{user.joinDate}</TableCell>
                          <TableCell>
                            <Button variant="outline" size="sm">
                              View Details
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Lessons Tab */}
          <TabsContent value="lessons">
            <Card>
              <CardHeader>
                <CardTitle>Upload New Lesson</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="lessonTitle">Lesson Title</Label>
                  <Input
                    id="lessonTitle"
                    placeholder="Enter lesson title"
                    value={lessonTitle}
                    onChange={(e) => setLessonTitle(e.target.value)}
                    className="mt-2"
                  />
                </div>
                <div>
                  <Label htmlFor="lessonType">Lesson Type</Label>
                  <select
                    id="lessonType"
                    className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md"
                    value={lessonType}
                    onChange={(e) => setLessonType(e.target.value)}
                  >
                    <option value="video">Video</option>
                    <option value="pdf">PDF</option>
                    <option value="text">Text</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="lessonMonth">Month</Label>
                  <select
                    id="lessonMonth"
                    className="w-full mt-2 px-3 py-2 border border-gray-300 rounded-md"
                    value={lessonMonth}
                    onChange={(e) => setLessonMonth(e.target.value)}
                  >
                    <option value="1">Month 1</option>
                    <option value="2">Month 2</option>
                    <option value="3">Month 3</option>
                  </select>
                </div>
                <div>
                  <Label htmlFor="lessonFile">Upload File</Label>
                  <div className="mt-2 flex items-center justify-center w-full">
                    <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-gray-300 border-dashed rounded-lg cursor-pointer bg-gray-50 hover:bg-gray-100">
                      <div className="flex flex-col items-center justify-center pt-5 pb-6">
                        {lessonType === 'video' ? (
                          <Video className="w-10 h-10 mb-3 text-gray-400" />
                        ) : (
                          <FileText className="w-10 h-10 mb-3 text-gray-400" />
                        )}
                        <p className="mb-2 text-sm text-gray-500">
                          <span className="font-semibold">Click to upload</span> or drag and drop
                        </p>
                        <p className="text-xs text-gray-500">
                          {lessonType === 'video' ? 'MP4, MOV (MAX. 500MB)' : 'PDF, DOC (MAX. 50MB)'}
                        </p>
                      </div>
                      <input id="lessonFile" type="file" className="hidden" />
                    </label>
                  </div>
                </div>
                <Button onClick={handleUploadLesson} className="w-full">
                  <Upload className="h-4 w-4 mr-2" />
                  Upload Lesson
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Reports Tab */}
          <TabsContent value="reports">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Card>
                <CardHeader>
                  <CardTitle>User Progress Report</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Download a comprehensive report of all user progress including budget, savings, and debt tracking.
                  </p>
                  <Button onClick={() => handleDownloadReport('User Progress')} className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Financial Summary Report</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Download aggregated financial data across all users for analysis and insights.
                  </p>
                  <Button onClick={() => handleDownloadReport('Financial Summary')} className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Lesson Engagement Report</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    Track which lessons are most popular and user engagement metrics.
                  </p>
                  <Button onClick={() => handleDownloadReport('Lesson Engagement')} className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle>Monthly Activity Report</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-gray-600 mb-4">
                    View monthly statistics on user activity, registrations, and completion rates.
                  </p>
                  <Button onClick={() => handleDownloadReport('Monthly Activity')} className="w-full">
                    <Download className="h-4 w-4 mr-2" />
                    Download Report
                  </Button>
                </CardContent>
              </Card>
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}
