import React from 'react';
import { Search as SearchIcon, MapPin, Clock, User } from 'lucide-react';
import { Layout } from '@/components/layout';
import { Button, Input, Card } from '@/components/ui';

interface SearchResult {
  student: {
    rollNumber: string;
    name: string;
  };
  exam: {
    title: string;
    date: string;    // YYYY-MM-DD
    time: string;    // "HH:MM"
    subject: string;
    semester: string;
  };
  seating: {
    centerName: string;
    location: string;
    seatNumber: string;
    row: number;
    column: number;
  };
}

const Search: React.FC = () => {
  const [rollNumber, setRollNumber] = React.useState('');
  const [searchResult, setSearchResult] = React.useState<SearchResult | null>(null);
  const [isLoading, setIsLoading] = React.useState(false);
  const [error, setError] = React.useState('');

  const handleSearch = async () => {
    const rn = rollNumber.trim().toUpperCase();
    if (!rn) {
      setError('Please enter your roll number');
      return;
    }

    setIsLoading(true);
    setError('');
    setSearchResult(null);

    try {
      const res = await fetch(`http://localhost:3000/api/search/${rn}`, {
            headers: { 'Content-Type': 'application/json' }
             });
      const body = await res.json();

      if (!res.ok) {
        setError(body.message || 'No seat arrangement found. Please try again.');
      } else if (!body.success) {
        setError(body.message || 'Unexpected error');
      } else {
        setSearchResult(body.data);
      }
    } catch (e) {
      console.error('Fetch error:', e);
      setError('Network error. Please try again.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <div className="min-h-screen bg-gray-50 py-12 px-4">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-black mb-4">
              Find Your Exam Seat
            </h1>
            <p className="text-xl text-gray-600">
              Enter your roll number to get instant seating information
            </p>
          </div>

          {/* Search Form */}
          <Card className="mb-8">
            <Card.Content className="p-8">
              <div className="flex flex-col md:flex-row gap-4">
                <div className="flex-1">
                  <Input
                    label="Roll Number"
                    placeholder="2021CS01"
                    value={rollNumber}
                    onChange={setRollNumber}
                    error={error}
                    className="text-lg"
                  />
                </div>
                <div className="flex items-end">
                  <Button
                    onClick={handleSearch}
                    loading={isLoading}
                    size="lg"
                    className="w-full md:w-auto px-8"
                  >
                    <SearchIcon className="w-5 h-5 mr-2" />
                    Search
                  </Button>
                </div>
              </div>
            </Card.Content>
          </Card>

          {/* Search Result */}
          {searchResult && (
            <Card className="animate-fade-in">
              <Card.Header>
                <h2 className="text-2xl font-semibold text-green-600 flex items-center">
                  <SearchIcon className="w-6 h-6 mr-2" />
                  Seat Found!
                </h2>
              </Card.Header>

              <Card.Content className="space-y-6">
                {/* Student Info */}
                <div className="flex items-start space-x-4 p-4 bg-gray-50 rounded-lg">
                  <User className="w-6 h-6 text-gray-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Student Information</h3>
                    <p className="text-gray-600">Roll Number: {searchResult.student.rollNumber}</p>
                    <p className="text-gray-600">Name: {searchResult.student.name}</p>
                  </div>
                </div>

                {/* Exam Info */}
                <div className="flex items-start space-x-4 p-4 bg-blue-50 rounded-lg">
                  <Clock className="w-6 h-6 text-blue-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Exam Details</h3>
                    <p className="text-gray-600">Subject: {searchResult.exam.subject}</p>
                    <p className="text-gray-600">
                      Date:{' '}
                      {new Date(searchResult.exam.date).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: '2-digit',
                        year: 'numeric'
                      })}
                    </p>
                    <p className="text-gray-600">Time: {searchResult.exam.time}</p>
                    <p className="text-gray-600">Semester: {searchResult.exam.semester}</p>
                  </div>
                </div>

                {/* Seating Info */}
                <div className="flex items-start space-x-4 p-4 bg-green-50 rounded-lg">
                  <MapPin className="w-6 h-6 text-green-600 mt-1" />
                  <div>
                    <h3 className="font-semibold text-gray-900">Seating Arrangement</h3>
                    <p className="text-gray-600">Center: {searchResult.seating.centerName}</p>
                    <p className="text-gray-600">Location: {searchResult.seating.location}</p>
                    <p className="text-lg font-bold text-green-600">
                      Seat Number: {searchResult.seating.seatNumber}
                    </p>
                  </div>
                </div>
              </Card.Content>

              <Card.Footer>
                <div className="flex flex-col sm:flex-row gap-4">
                  <Button variant="outline" className="flex-1">
                    Print Details
                  </Button>
                  <Button variant="outline" className="flex-1">
                    Get Directions
                  </Button>
                  <Button variant="primary" className="flex-1">
                    Share
                  </Button>
                </div>
              </Card.Footer>
            </Card>
          )}

          {/* Help Section */}
          <div className="mt-12 text-center">
            <h3 className="text-xl font-semibold text-gray-900 mb-4">Need Help?</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: 'Roll Number Format',
                  text: 'Use the format provided by your college (e.g., 2021CS01)'
                },
                {
                  title: "Can't Find Your Seat?",
                  text: 'Contact your exam department or try again later'
                },
                {
                  title: 'Technical Issues?',
                  text: 'Reach out to our support team for assistance'
                }
              ].map((item, i) => (
                <Card key={i}>
                  <Card.Content className="text-center p-6">
                    <h4 className="font-semibold mb-2">{item.title}</h4>
                    <p className="text-sm text-gray-600">{item.text}</p>
                  </Card.Content>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default Search;
