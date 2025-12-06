import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './Admin.css'; // Use the same shared admin styles

// Image Modal Component
function ImageModal({ imageUrl, altText, onClose }) {
    return (
        <div className="image-modal-overlay" onClick={onClose}>
            <div className="image-modal-content" onClick={(e) => e.stopPropagation()}>
                <img src={imageUrl} alt={altText} />
            </div>
        </div>
    );
}

function Clothing() {
  const [clothingItems, setClothingItems] = useState([]);
  const [selectedImage, setSelectedImage] = useState(null);
  // --- START: Define the base API URL ---
  const API_BASE_URL = process.env.REACT_APP_API_URL;
  // --- END: Define the base API URL ---


  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/clothing`);
        setClothingItems(response.data);
      } catch (error) {
        console.error("Failed to fetch clothing items:", error);
      }
    };
    fetchItems();
  }, [API_BASE_URL]);

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const handleCloseModal = () => {
    setSelectedImage(null);
  };

  return (
    <div>
      {selectedImage && <ImageModal imageUrl={selectedImage} altText="Enlarged view" onClose={handleCloseModal} />}

      <div className="page-header">
        <h1 className="page-title">Clothing Inventory & Availability</h1>
      </div>

      <div className="admin-table-container">
        <table className="admin-table">
            <thead>
                <tr>
                    <th>Image</th>
                    <th>Details</th>
                    <th>Rate</th>
                    <th>Status</th>
                </tr>
            </thead>
            <tbody>
                {clothingItems.map((item) => {
                    // --- START: Construct the full image URL ---
                    const imageUrl = `${API_BASE_URL}${item.cloth_image}`;
                    // --- END: Construct the full image URL ---
                    return (
                        <tr key={item._id}>
                            <td>
                                <img 
                                    src={imageUrl} 
                                    alt={item.cloth_name} 
                                    className="table-image"
                                    style={{cursor: 'pointer'}}
                                    // Pass the full URL to the click handler
                                    onClick={() => handleImageClick(imageUrl)}
                                />
                            </td>
                            <td className="align-top" style={{whiteSpace: 'normal', minWidth: '300px'}}>
                                <p className="table-details-name">{item.cloth_name}</p>
                                <p className="table-details-secondary" style={{fontWeight: '600'}}>{item.category}</p>
                                <p className="table-details-secondary">{item.description}</p>
                                <p className="table-details-meta">
                                    <strong>Color:</strong> {item.cloth_color} | <strong>Size:</strong> {item.cloth_size}
                                </p>
                            </td>
                            <td className="align-top">₹{item.cloth_rate}</td>
                            <td className="align-top">
                                <span className={`status-badge status-${item.cloth_status.toLowerCase()}`}>
                                    {item.cloth_status}
                                </span>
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

export default Clothing;

