import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css';

// --- Form Component (Modal) ---
function ClothingForm({ item, onSave, onCancel }) {
  const [formData, setFormData] = useState(item);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    setFormData(item);
  }, [item]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    setSelectedFile(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSave(formData, selectedFile);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <h2 className="modal-title">{item._id ? 'Edit Clothing Item' : 'Add New Item'}</h2>
        <form onSubmit={handleSubmit} className="modal-form">
          <input type="text" name="cloth_name" value={formData.cloth_name} onChange={handleChange} placeholder="Cloth Name" className="modal-input" required />
          <select name="category" value={formData.category} onChange={handleChange} className="modal-input">
            <option>Suites & Tuxedoes</option>
            <option>Blazers</option>
            <option>Indo Western</option>
            <option>Western</option>
            <option>Jodhpuri</option>
            <option>Kurtha Set</option>
            <option>Kids Suite</option>
            <option>Accesories</option>
          </select>
          <label htmlFor="cloth_image" className="block text-sm font-medium text-gray-300">Cloth Image</label>
          <input 
            type="file" 
            name="cloth_image" 
            id="cloth_image"
            onChange={handleFileChange} 
            className="modal-input" 
            required={!item._id} 
          />
          <div className="form-grid">
            <input type="text" name="cloth_color" value={formData.cloth_color} onChange={handleChange} placeholder="Color" className="modal-input" required />
            <input type="text" name="cloth_size" value={formData.cloth_size} onChange={handleChange} placeholder="Size (e.g., S, M, L)" className="modal-input" required />
          </div>
          <textarea name="description" value={formData.description} onChange={handleChange} placeholder="Description" rows="3" className="modal-input" required></textarea>
          <div className="form-grid">
            <input type="number" name="cloth_rate" value={formData.cloth_rate} onChange={handleChange} placeholder="Rate per day" className="modal-input" required />
            <select name="cloth_status" value={formData.cloth_status} onChange={handleChange} className="modal-input">
              <option>Available</option>
              <option>Booked</option>
              <option>Maintenance</option>
            </select>
          </div>
          <div className="modal-actions">
            <button type="button" onClick={onCancel} className="cancel-button">Cancel</button>
            <button type="submit" className="primary-button">Save Changes</button>
          </div>
        </form>
      </div>
    </div>
  );
}


// --- Main Clothing Management Component ---
function ManageClothing() {
  const [clothingItems, setClothingItems] = useState([]);
  const [isFormVisible, setIsFormVisible] = useState(false);
  const [editingItem, setEditingItem] = useState(null);
  const API_URL = `${process.env.REACT_APP_API_URL}/clothing`;

  useEffect(() => {
    const fetchItems = async () => {
        try {
            const response = await axios.get(API_URL);
            setClothingItems(response.data);
        } catch (error) { console.error("Failed to fetch items", error); }
    };
    fetchItems();
  }, [API_URL]);

  const handleAddItem = () => {
    setEditingItem({ category: 'Suites & Tuxedoes', cloth_name: '', cloth_image: '', cloth_color: '', cloth_size: '', description: '', cloth_rate: '', cloth_status: 'Available' });
    setIsFormVisible(true);
  };

  const handleEditItem = (item) => {
    setEditingItem(item);
    setIsFormVisible(true);
  };

  const handleRemoveItem = async (itemId) => {
    if (window.confirm('Are you sure you want to permanently remove this item?')) {
      try {
        await axios.delete(`${API_URL}/${itemId}`);
        setClothingItems(prev => prev.filter(item => item._id !== itemId));
      } catch (error) { 
        alert(error.response?.data?.message || "Error: Could not remove item."); 
      }
    }
  };

  const handleSaveItem = async (itemData, file) => {
    const formData = new FormData();
    for (const key in itemData) {
      formData.append(key, itemData[key]);
    }
    if (file) {
      formData.append('cloth_image', file);
    }

    try {
        const config = { headers: { 'Content-Type': 'multipart/form-data' } };
        if (itemData._id) {
            const response = await axios.put(`${API_URL}/${itemData._id}`, formData, config);
            setClothingItems(prev => prev.map(item => item._id === itemData._id ? response.data : item));
        } else {
            const response = await axios.post(API_URL, formData, config);
            setClothingItems(prev => [response.data, ...prev]);
        }
    } catch (error) {
        console.error("Error saving item:", error);
        alert(error.response?.data?.message || "Error: Could not save item.");
    } finally {
        setIsFormVisible(false);
        setEditingItem(null);
    }
  };
  
  return (
    <div>
      {isFormVisible && <ClothingForm item={editingItem} onSave={handleSaveItem} onCancel={() => setIsFormVisible(false)} />}
      
      <div className="page-header">
        <h1 className="page-title">Manage Clothing Inventory</h1>
        <button onClick={handleAddItem} className="primary-button">
            Add New Item
        </button>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
            <thead>
                <tr>
                    <th>Image</th>
                    <th>Details</th>
                    <th>Rate</th>
                    <th>Status</th>
                    <th className="text-center">Actions</th>
                </tr>
            </thead>
            <tbody>
                {clothingItems.map((item) => {
                    const isBooked = item.cloth_status === 'Booked';
                    return (
                        <tr key={item._id}>
                            <td><img src={`${process.env.REACT_APP_API_URL}${item.cloth_image}`} alt={item.cloth_name} className="table-image" /></td>
                            <td className="align-top">
                                <p className="font-bold">{item.cloth_name}</p>
                                <p className="text-sm text-gray-400">{item.category}</p>
                            </td>
                            <td className="align-top">₹{item.cloth_rate}</td>
                            <td className="align-top">
                                <span className={`status-badge status-${item.cloth_status.toLowerCase()}`}>
                                    {item.cloth_status}
                                </span>
                            </td>
                            <td className="text-center align-top">
                               <button 
                                    onClick={() => handleEditItem(item)} 
                                    className="primary-button"
                                    disabled={isBooked}
                                    style={{
                                        marginRight: '0.5rem', 
                                        backgroundColor: isBooked ? '#555' : '#3b82f6',
                                        cursor: isBooked ? 'not-allowed' : 'pointer'
                                    }}
                                    title={isBooked ? "Cannot edit a booked item" : "Edit Item"}
                                >
                                    Edit
                                </button>
                                <button 
                                    onClick={() => handleRemoveItem(item._id)} 
                                    className="cancel-button" 
                                    disabled={isBooked}
                                    style={{
                                        backgroundColor: isBooked ? '#555' : '#ef4444',
                                        cursor: isBooked ? 'not-allowed' : 'pointer'
                                    }}
                                    title={isBooked ? "Cannot remove a booked item" : "Remove Item"}
                                >
                                    Remove
                                </button>
                            </td>
                        </tr>
                    )
                })}
            </tbody>
        </table>
      </div>
    </div>
  );
}

export default ManageClothing;

