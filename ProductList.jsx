import React from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import { Link } from 'react-router-dom';

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);
  const totalQuantity = useSelector(state => state.cart.totalQuantity);

  const plantsArray = [
    {
      category: 'Air Purifying Plants',
      plants: [
        {
          name: 'Snake Plant',
          image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_1280.jpg',
          description: 'Produces oxygen at night, improving indoor air quality.',
          cost: 15
        },
        {
          name: 'Spider Plant',
          image: 'https://cdn.pixabay.com/photo/2018/07/11/06/47/chlorophytum-3530413_1280.jpg',
          description: 'Filters formaldehyde and xylene from the air.',
          cost: 12
        },
        {
          name: 'Peace Lily',
          image: 'https://cdn.pixabay.com/photo/2019/06/12/14/14/peace-lilies-4269365_1280.jpg',
          description: 'Removes mold spores and purifies the air.',
          cost: 18
        },
        {
          name: 'Boston Fern',
          image: 'https://cdn.pixabay.com/photo/2020/04/30/19/52/sword-fern-5114339_1280.jpg',
          description: 'Adds humidity to the air and removes pollutants.',
          cost: 20
        },
        {
          name: 'Rubber Plant',
          image: 'https://cdn.pixabay.com/photo/2020/02/01/05/08/rubber-702-4809671_1280.jpg',
          description: 'Effective at removing toxins from indoor environments.',
          cost: 22
        },
        {
          name: 'Aloe Vera',
          image: 'https://cdn.pixabay.com/photo/2018/04/02/07/42/leaf-3283498_1280.jpg',
          description: 'Purifies air and has medicinal soothing properties.',
          cost: 14
        }
      ]
    },
    {
      category: 'Aromatic Fragrant Plants',
      plants: [
        {
          name: 'Lavender',
          image: 'https://cdn.pixabay.com/photo/2019/10/02/08/22/lavender-4520027_1280.jpg',
          description: 'Calming scent used in aromatherapy for relaxation.',
          cost: 20
        },
        {
          name: 'Jasmine',
          image: 'https://cdn.pixabay.com/photo/2019/07/22/09/16/jasmine-4354285_1280.jpg',
          description: 'Sweet fragrance that promotes restful sleep.',
          cost: 18
        },
        {
          name: 'Rosemary',
          image: 'https://cdn.pixabay.com/photo/2019/10/11/07/12/rosemary-4541241_1280.jpg',
          description: 'Aromatic herb excellent for cooking and air freshening.',
          cost: 15
        },
        {
          name: 'Mint',
          image: 'https://cdn.pixabay.com/photo/2017/07/12/12/23/peppermint-2496773_1280.jpg',
          description: 'Refreshing scent and great for teas and recipes.',
          cost: 12
        },
        {
          name: 'Lemon Balm',
          image: 'https://cdn.pixabay.com/photo/2019/09/16/07/41/lemon-balm-4480134_1280.jpg',
          description: 'Lemony aroma that calms the mind and reduces stress.',
          cost: 14
        },
        {
          name: 'Gardenia',
          image: 'https://cdn.pixabay.com/photo/2020/06/05/21/31/gardenia-5264348_1280.jpg',
          description: 'Exquisite fragrance with beautiful white blossoms.',
          cost: 25
        }
      ]
    },
    {
      category: 'Insect Repellent Plants',
      plants: [
        {
          name: 'Citronella',
          image: 'https://cdn.pixabay.com/photo/2015/01/07/15/51/lemon-grass-591506_1280.jpg',
          description: 'Natural mosquito repellent with a citrusy scent.',
          cost: 15
        },
        {
          name: 'Basil',
          image: 'https://cdn.pixabay.com/photo/2016/01/13/08/48/basil-1137236_1280.jpg',
          description: 'Repels flies and mosquitoes; great for cooking.',
          cost: 10
        },
        {
          name: 'Catnip',
          image: 'https://cdn.pixabay.com/photo/2015/07/02/21/16/cat-829681_1280.jpg',
          description: 'Repels mosquitoes ten times better than DEET.',
          cost: 13
        },
        {
          name: 'Marigold',
          image: 'https://cdn.pixabay.com/photo/2022/02/01/07/48/flower-6985575_1280.jpg',
          description: 'Bright blooms that deter aphids, mosquitoes, and whiteflies.',
          cost: 8
        },
        {
          name: 'Chrysanthemum',
          image: 'https://cdn.pixabay.com/photo/2019/10/10/18/24/chrysanthemum-4540085_1280.jpg',
          description: 'Contains pyrethrin, a natural insect repellent.',
          cost: 16
        },
        {
          name: 'Lemongrass',
          image: 'https://cdn.pixabay.com/photo/2015/01/07/15/51/lemon-grass-591506_1280.jpg',
          description: 'Strong citrus fragrance that naturally repels insects.',
          cost: 12
        }
      ]
    }
  ];

  const isInCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  return (
    <div className="product-list-container">
      {/* Navbar */}
      <div className="navbar">
        <div className="navbar-brand">
          <Link to="/" className="nav-link brand-link">🌿 Paradise Nursery</Link>
        </div>
        <div className="navbar-links">
          <Link to="/" className="nav-link">Home</Link>
          <Link to="/products" className="nav-link active-link">Plants</Link>
          <Link to="/cart" className="nav-link cart-link">
            🛒 Cart
            {totalQuantity > 0 && (
              <span className="cart-badge">{totalQuantity}</span>
            )}
          </Link>
        </div>
      </div>

      <div className="product-header">
        <h1>🌱 Our Collection</h1>
        <p>Explore our beautiful selection of houseplants</p>
      </div>

      {plantsArray.map((category, categoryIndex) => (
        <div key={categoryIndex} className="category-section">
          <h2 className="category-title">{category.category}</h2>
          <div className="product-grid">
            {category.plants.map((plant, plantIndex) => (
              <div key={plantIndex} className="product-card">
                <img
                  src={plant.image}
                  alt={plant.name}
                  className="product-image"
                />
                <div className="product-info">
                  <h3 className="product-name">{plant.name}</h3>
                  <p className="product-description">{plant.description}</p>
                  <p className="product-price">${plant.cost}</p>
                  <button
                    className={`add-to-cart-btn ${isInCart(plant.name) ? 'added' : ''}`}
                    onClick={() => handleAddToCart(plant)}
                    disabled={isInCart(plant.name)}
                  >
                    {isInCart(plant.name) ? 'Added to Cart ✓' : 'Add to Cart'}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
