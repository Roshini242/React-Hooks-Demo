import React, { useState } from 'react';
import myimage from '../images/headphone.jpeg';

function Counter() {
  const [count, setCount] = useState(1);

  const increment = () => setCount(count + 1);
  const decrement = () => {
    if (count > 1) setCount(count - 1);
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      height: '100vh'
      // No background color outside the card
    }}>
      <div style={{
        width: '350px',
        backgroundColor: '#fff',
        border: '1px solid #ddd',
        borderRadius: '12px',
        padding: '20px',
        boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
        textAlign: 'center'
      }}>
        {/* Product Image - clearer and neat */}
        <img
          src={myimage}
          alt="Wireless Headphones"
          style={{
            width: '100%',
            height: '220px',
            objectFit: 'contain',
            borderRadius: '10px',
            backgroundColor: '#fff',
            padding: '10px'
          }}
        />

        {/* Product Name */}
        <h2 style={{ marginTop: '15px', fontSize: '20px' }}>
          Wireless Bluetooth Headphones
        </h2>

        {/* Product Description */}
        <p style={{ color: '#555', fontSize: '14px' }}>
          High-quality over-ear wireless headphones with noise cancellation and 40 hours battery life. Perfect for travel and daily use.
        </p>
        <p> total price: $500</p>

        {/* Counter Section */}
        <div style={{ display: 'flex', justifyContent: 'center', gap: '10px', marginTop: '20px' }}>
          <button
            onClick={decrement}
            style={{
              width: '40px',
              height: '40px',
              fontSize: '24px',
              borderRadius: '50%',
              border: '1px solid #ccc',
              backgroundColor: '#fff',
              cursor: 'pointer'
            }}
          >−</button>

          <input
            type="number"
            value={count}
            readOnly
            style={{
              width: '60px',
              height: '40px',
              textAlign: 'center',
              fontSize: '20px',
              border: '1px solid #ccc',
              borderRadius: '5px',
              backgroundColor: '#fff'
            }}
          />

          <button
            onClick={increment}
            style={{
              width: '40px',
              height: '40px',
              fontSize: '24px',
              borderRadius: '50%',
              border: '1px solid #ccc',
              backgroundColor: '#fff',
              cursor: 'pointer'
            }}
          >+</button>
        </div>
      </div>
    </div>
  );
}

export default Counter;
