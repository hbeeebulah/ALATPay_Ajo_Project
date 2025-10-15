// src/components/CreateGroupForm.js
import React, { useState } from 'react';
import axios from 'axios';

const CreateGroupForm = () => {
  const [groupName, setGroupName] = useState('');
  const [adminEmail, setAdminEmail] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [message, setMessage] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage('');

    try {
      // The frontend calls YOUR backend, not ALATPay directly
      const response = await axios.post('http://localhost:5000/api/create-group', {
        groupName,
        adminEmail,
      });

      const accountNumber = response.data?.data?.account_number;
      setMessage(`Success! Group created with account number: ${accountNumber}`);
      setGroupName('');
      setAdminEmail('');

    } catch (error) {
      const errorMessage = error.response?.data?.message || 'An error occurred.';
      setMessage(`Error: ${errorMessage}`);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div style={{ maxWidth: '500px', margin: 'auto', padding: '20px' }}>
      <h2>Create New Ajo Group</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: '15px' }}>
          <label>Group Name</label>
          <input
            type="text"
            value={groupName}
            onChange={(e) => setGroupName(e.target.value)}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <div style={{ marginBottom: '15px' }}>
          <label>Your Email</label>
          <input
            type="email"
            value={adminEmail}
            onChange={(e) => setAdminEmail(e.target.value)}
            required
            style={{ width: '100%', padding: '8px' }}
          />
        </div>
        <button type="submit" disabled={isLoading} style={{ padding: '10px 15px' }}>
          {isLoading ? 'Creating...' : 'Create Group'}
        </button>
      </form>
      {message && <p style={{ marginTop: '20px' }}>{message}</p>}
    </div>
  );
};

export default CreateGroupForm;