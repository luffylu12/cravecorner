import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { ArrowLeft, ShoppingCart } from "lucide-react";
import axios from "axios";
import { toast } from "sonner";

const BACKEND_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BACKEND_URL}/api`;

const Menu = () => {
  const navigate = useNavigate();
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Sample menu items for display
  const sampleMenuItems = [
    {
      id: "1",
      name: "Classic Beef Burger",
      description: "Premium beef patty with lettuce, tomato, onion, pickles, and our special sauce",
      price: 8.99,
      category: "Burgers",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=srgb&fm=jpg&q=85",
      popular: true
    },
    {
      id: "2",
      name: "Cheese Deluxe",
      description: "Double beef patty loaded with cheddar, bacon, and caramelized onions",
      price: 10.99,
      category: "Burgers",
      image: "https://images.unsplash.com/photo-1632898658005-af95f6fa589c?crop=entropy&cs=srgb&fm=jpg&q=85",
      popular: true
    },
    {
      id: "3",
      name: "Chicken Supreme",
      description: "Crispy fried chicken breast with mayo, lettuce, and spicy sauce",
      price: 9.49,
      category: "Burgers",
      image: "https://images.unsplash.com/photo-1610440042657-612c34d95e9f?crop=entropy&cs=srgb&fm=jpg&q=85",
      popular: false
    },
    {
      id: "4",
      name: "Veggie Delight",
      description: "Plant-based patty with avocado, sprouts, and vegan mayo",
      price: 9.99,
      category: "Burgers",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=srgb&fm=jpg&q=85",
      popular: false
    },
    {
      id: "5",
      name: "Loaded Fries",
      description: "Crispy fries topped with cheese, bacon bits, and sour cream",
      price: 5.99,
      category: "Sides",
      image: "https://images.unsplash.com/photo-1699236290868-8070cd393ba6?crop=entropy&cs=srgb&fm=jpg&q=85",
      popular: true
    },
    {
      id: "6",
      name: "Onion Rings",
      description: "Golden crispy onion rings served with ranch dip",
      price: 4.49,
      category: "Sides",
      image: "https://images.unsplash.com/photo-1699236290868-8070cd393ba6?crop=entropy&cs=srgb&fm=jpg&q=85",
      popular: false
    },
    {
      id: "7",
      name: "Craft Shake",
      description: "Creamy milkshake available in vanilla, chocolate, or strawberry",
      price: 4.99,
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=srgb&fm=jpg&q=85",
      popular: true
    },
    {
      id: "8",
      name: "Fresh Lemonade",
      description: "Homemade lemonade with fresh mint",
      price: 3.49,
      category: "Drinks",
      image: "https://images.unsplash.com/photo-1550547660-d9450f859349?crop=entropy&cs=srgb&fm=jpg&q=85",
      popular: false
    }
  ];

  useEffect(() => {
    fetchMenuItems();
  }, []);

  const fetchMenuItems = async () => {
    try {
      const response = await axios.get(`${API}/menu`);
      if (response.data.length > 0) {
        setMenuItems(response.data);
      } else {
        setMenuItems(sampleMenuItems);
      }
    } catch (error) {
      console.error("Error fetching menu:", error);
      setMenuItems(sampleMenuItems);
    } finally {
      setLoading(false);
    }
  };

  const categories = ["All", ...new Set(menuItems.map(item => item.category))];

  const filteredItems = selectedCategory === "All" 
    ? menuItems 
    : menuItems.filter(item => item.category === selectedCategory);

  const handleOrderItem = (item) => {
    toast.success(`${item.name} added to cart!`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-orange-50">
      {/* Header */}
      <div className="bg-white/95 backdrop-blur-md shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <button
              onClick={() => navigate("/")}
              className="flex items-center gap-2 text-gray-700 hover:text-orange-500 transition-colors"
              data-testid="back-to-home-btn"
            >
              <ArrowLeft size={20} />
              <span className="font-medium">Back to Home</span>
            </button>
            <h1 className="text-2xl sm:text-3xl font-bold text-gray-900" data-testid="menu-page-title">
              Our <span className="text-orange-500">Menu</span>
            </h1>
            <button className="p-2 rounded-full hover:bg-gray-100 transition-colors relative" data-testid="cart-btn">
              <ShoppingCart size={24} />
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center" data-testid="cart-count">
                0
              </span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {/* Category Filter */}
        <div className="mb-12">
          <div className="flex flex-wrap gap-3 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-orange-500 text-white shadow-lg scale-105"
                    : "bg-white text-gray-700 hover:bg-orange-100"
                }`}
                data-testid={`category-${category.toLowerCase()}-btn`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>

        {/* Menu Items Grid */}
        {loading ? (
          <div className="text-center py-20" data-testid="loading-menu">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-orange-500"></div>
            <p className="mt-4 text-gray-600">Loading menu...</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredItems.map((item) => (
              <div
                key={item.id}
                className="card-hover bg-white rounded-2xl overflow-hidden shadow-md"
                data-testid={`menu-item-${item.id}`}
              >
                <div className="relative h-56 overflow-hidden">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                    data-testid={`menu-item-image-${item.id}`}
                  />
                  {item.popular && (
                    <div className="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold" data-testid={`popular-badge-${item.id}`}>
                      Popular
                    </div>
                  )}
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2" data-testid={`menu-item-name-${item.id}`}>
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mb-4 text-sm" data-testid={`menu-item-description-${item.id}`}>
                    {item.description}
                  </p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-orange-500" data-testid={`menu-item-price-${item.id}`}>
                      £{item.price.toFixed(2)}
                    </span>
                    <button
                      onClick={() => handleOrderItem(item)}
                      className="bg-orange-500 text-white px-6 py-2 rounded-full font-semibold hover:bg-orange-600 transition-colors"
                      data-testid={`add-to-cart-btn-${item.id}`}
                    >
                      Add to Cart
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {filteredItems.length === 0 && !loading && (
          <div className="text-center py-20" data-testid="no-items-message">
            <p className="text-xl text-gray-600">No items found in this category.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu;