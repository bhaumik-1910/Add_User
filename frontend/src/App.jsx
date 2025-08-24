import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Container, Typography, TextField, Button, Card, CardContent, Stack } from '@mui/material';

const API = 'http://localhost:5000/api/users';

const App = () => {
  const [users, setUsers] = useState([]);
  const [name, setName] = useState('');
  const [editing, setEditing] = useState(null);

  const fetchUsers = async () => {
    const res = await axios.get(API);
    setUsers(res.data);
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleSubmit = async () => {
    if (editing) {
      await axios.put(`${API}/${editing._id}`, { name });
      setEditing(null);
    } else {
      await axios.post(API, { name });
    }
    setName('');
    fetchUsers();
  };

  const handleDelete = async (id) => {
    await axios.delete(`${API}/${id}`);
    fetchUsers();
  };

  const handleEdit = (user) => {
    setEditing(user);
    setName(user.name);
  };

  return (
    <Container maxWidth="sm" sx={{ mt: 5 }}>
      <Typography variant="h4" gutterBottom align="center">User Manager</Typography>
      <Stack spacing={2}>
        <TextField
          label="Name"
          variant="outlined"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <Button variant="contained" onClick={handleSubmit}>
          {editing ? 'Update User' : 'Add User'}
        </Button>
      </Stack>

      <Stack spacing={2} mt={4}>
        {users.map(user => (
          <Card key={user._id}>
            <CardContent sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Typography>{user.name}</Typography>
              <Stack direction="row" spacing={1}>
                <Button variant="outlined" onClick={() => handleEdit(user)}>Edit</Button>
                <Button variant="contained" color="error" onClick={() => handleDelete(user._id)}>Delete</Button>
              </Stack>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </Container>
  );
};

export default App;
