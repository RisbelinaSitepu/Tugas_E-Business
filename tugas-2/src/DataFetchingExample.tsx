import React, { useEffect, useState } from 'react';

interface Post {
  userId: number;
  id: number;
  title: string;
  body: string;
}

interface FetchDataProps {
  userId?: number;
}

const DataFetchingExample: React.FC<FetchDataProps> = ({ userId = 1 }) => {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  // Fetch data when component mounts or userId changes
  useEffect(() => {
    const fetchPosts = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data: Post[] = await response.json();
        setPosts(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchPosts();

    // Optional cleanup function for cancelling requests
    return () => {
      // You can add request cancellation logic here if needed
      console.log('Cleanup: potential request cancellation');
    };
  }, [userId]); // Re-fetch when userId changes

  if (loading) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ fontSize: '18px', color: '#666' }}>Loading posts...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div style={{ 
        padding: '20px', 
        textAlign: 'center',
        fontFamily: 'Arial, sans-serif'
      }}>
        <div style={{ color: '#dc3545', fontSize: '18px' }}>
          Error: {error}
        </div>
      </div>
    );
  }

  return (
    <div style={{ padding: '20px', fontFamily: 'Arial, sans-serif' }}>
      <h1>Data Fetching Example</h1>
      <p style={{ color: '#666', marginBottom: '20px' }}>
        Showing posts for User ID: {userId}
      </p>
      
      <div style={{ display: 'grid', gap: '15px' }}>
        {posts.map(post => (
          <div 
            key={post.id}
            style={{
              padding: '15px',
              border: '1px solid #ddd',
              borderRadius: '8px',
              backgroundColor: '#f8f9fa'
            }}
          >
            <h3 style={{ margin: '0 0 10px 0', color: '#333' }}>
              {post.title}
            </h3>
            <p style={{ margin: 0, color: '#666', lineHeight: '1.5' }}>
              {post.body}
            </p>
            <div style={{ 
              marginTop: '10px', 
              fontSize: '12px', 
              color: '#999' 
            }}>
              Post ID: {post.id} | User ID: {post.userId}
            </div>
          </div>
        ))}
      </div>

      {posts.length === 0 && (
        <div style={{ 
          textAlign: 'center', 
          padding: '40px',
          color: '#666'
        }}>
          No posts found for this user.
        </div>
      )}
    </div>
  );
};

export default DataFetchingExample;