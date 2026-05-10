import React, { useState } from 'react';

const MedicalShopForm = () => {
  const [shop, setShop] = useState({
    name: "",
    address: "",
    phone: ""
  });

  const handleChange = (e) => {
    setShop({ ...shop, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Medical Shop Added:", shop);
  };

  return (
    <form onSubmit={handleSubmit}>
      <input 
        type="text" 
        name="name" 
        placeholder="Shop Name"
        onChange={handleChange}
      />

      <input 
        type="text" 
        name="address" 
        placeholder="Address"
        onChange={handleChange}
      />

      <input 
        type="text" 
        name="phone" 
        placeholder="Phone Number"
        onChange={handleChange}
      />

      <button type="submit">Add Shop</button>
    </form>
  );
};

export default MedicalShopForm;