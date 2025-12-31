'use client'; // This is a client component

import React, { useState, useEffect } from 'react';

interface Lead {
  id: number;
  first_name: string;
  last_name:string;
  email: string;
  phone:string;
}

const LeadsPage = () => {
  const [leads, setLeads] = useState<Lead[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        // Fetch data from the API route defined in Step 1
        const response = await fetch('/api/leads');
        if (!response.ok) {
          throw new Error('Failed to fetch data');
        }
        const data: User[] = await response.json();
        setLeads(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'An unknown error occurred');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

  return (
    <div>
      <h1>Leads API Results </h1>
      <table style={{ border: '1px solid black', borderCollapse: 'collapse', width: '100%' }}>
        <thead>
          <tr style={{ border: '1px solid black', background: '#f2f2f2' }}>
            <th>ID</th>
            <th>First Name</th>
            <th>Last Name</th>
            <th>Email</th>
            <th>Phone</th>
            <th>Company Name</th>
            <th>Company Website</th>
            <th>Company Industry</th>
            <th>Company Size</th>
            <th>Services</th>

          </tr>
        </thead>
        <tbody>
          {leads.map((user) => (
            <tr key={user.id} style={{ border: '1px solid black' }}>
              <td>{user.id}</td>
              <td>{user.first_name}</td>
              <td>{user.last_name}</td>
              <td>{user.email}</td>
              <td>{user.phone}</td>
              <td>{user.company_name}</td>
              <td>{user.company_website}</td>
                <td>{user.company_industry}</td>
                  <td>{user.company_size}</td>
                  <td>{user.services}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default LeadsPage;
