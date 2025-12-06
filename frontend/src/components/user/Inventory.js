import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './User.css';
import BookingModal from './BookingModal';

// Image Popup Component
function ImagePopup({ imageUrl, onClose }) {
  return (
    <div className="image-popup-overlay" onClick={onClose}>
      <div className="image-popup-content">
        <img src={imageUrl} alt="Enlarged view" />
      </div>
    </div>
  );
}

function Inventory() {
  const [clothingItems, setClothingItems] = useState([]);
  const [filteredItems, setFilteredItems] = useState([]);
  const [activeFilter, setActiveFilter] = useState('All');
  const [selectedItem, setSelectedItem] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  // --- START: Define the base API URL ---
  const API_BASE_URL = process.env.REACT_APP_API_URL;
  // --- END: Define the base API URL ---

  useEffect(() => {
    const fetchItems = async () => {
      try {
        const response = await axios.get(`${API_BASE_URL}/clothing`);
        setClothingItems(response.data);
        setFilteredItems(response.data);
      } catch (error) {
        console.error("Failed to fetch inventory:", error);
      }
    };
    fetchItems();
  }, [API_BASE_URL]);

  const handleFilter = (category) => {
    setActiveFilter(category);
    if (category === 'All') {
      setFilteredItems(clothingItems);
    } else {
      setFilteredItems(clothingItems.filter(item => item.category === category));
    }
  };

  const handleBookNowClick = (item) => {
    if (item.cloth_status !== 'Available') {
      alert('This item is currently unavailable for booking.');
      return;
    }
    setSelectedItem(item);
    setIsModalOpen(true);
  };

  const handleImageClick = (imageUrl) => {
    setSelectedImage(imageUrl);
  };

  const handleCloseModal = () => {
    setIsModalOpen(false);
    setSelectedItem(null);
  };

  const categories = ['All', ...new Set(clothingItems.map(item => item.category))];

  return (
    <div>
      {isModalOpen && <BookingModal item={selectedItem} onClose={handleCloseModal} />}
      {selectedImage && <ImagePopup imageUrl={selectedImage} onClose={() => setSelectedImage(null)} />}

      <div className="page-header">
        <h1 className="page-title">Our Collection</h1>
      </div>
      
      <div className="filter-button-container">
        {categories.map(category => (
          <button 
            key={category} 
            onClick={() => handleFilter(category)} 
            className={`filter-button ${activeFilter === category ? 'active' : ''}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="inventory-grid">
        {filteredItems.map(item => {
          // --- START: Construct the full image URL ---
          const imageUrl = `${API_BASE_URL}${item.cloth_image}`;
          // --- END: Construct the full image URL ---
          return (
            <div key={item._id} className="inventory-card">
              <img 
                src={imageUrl} 
                alt={item.cloth_name} 
                onClick={() => handleImageClick(imageUrl)}
                style={{cursor: 'pointer'}}
              />
              <div className="inventory-card-content">
                <h2 className="inventory-card-title">{item.cloth_name}</h2>
                <p className="inventory-card-category">{item.category}</p>
                <div className="inventory-card-footer">
                  <span className="inventory-card-price">₹{item.cloth_rate}<span className="price-per-day">/ day</span></span>
                  <button 
                    className="primary-button" 
                    onClick={() => handleBookNowClick(item)}
                    disabled={item.cloth_status !== 'Available'}
                    style={{ opacity: item.cloth_status !== 'Available' ? 0.5 : 1 }}
                  >
                    {item.cloth_status === 'Available' ? 'Book Now' : 'Unavailable'}
                  </button>
                </div>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  );
}

export default Inventory;

