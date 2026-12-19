//Task6-Dropdown
// import React, { useState } from 'react';
// import productsdata from './productsdata.json';

// export default function Dropdown() {

//     const [selectedCategory, setSelectedCategory] = useState("");

//     const handleChange = (e) => {
//         setSelectedCategory(e.target.value);
//     };

//     // Filter products based on category
//     const filteredProducts = productsdata.filter((product) => {
//         return product.category === selectedCategory;
//     });

//     return (
//         <div>
//             <h1>Product Categories</h1>

//             <select value={selectedCategory} onChange={handleChange}>
//                 <option value="">Select Category</option>
//                 <option value="men's clothing">Menswear</option>
//                 <option value="women's clothing">Womens Wear</option>
//                 <option value="electronics">Electronics</option>
//                 <option value="jewelery">Jewellery</option>
//             </select>

//             <h2>Products:</h2>

//             {filteredProducts.map((product) => (
//                 <div key={product.id}>
//                     <h3>{product.title}</h3>
//                     <p>Price: ${product.price}</p>
//                 </div>
//             ))}

//         </div>
//     );
// }

//Task-7 Crads Display when click on dropdown

import React, { useState } from 'react';
import productsdata from './productsdata.json';
import './Dropdown.css';

export default function Dropdown() {

    const [selectedCategory, setSelectedCategory] = useState("");

    const handleChange = (e) => {
        setSelectedCategory(e.target.value);
    };

    const filteredProducts = productsdata.filter((product) => {
        return product.category === selectedCategory;
    });

    return (
        <div className="container">

            <h1>Product Categories</h1>

            <select value={selectedCategory} onChange={handleChange}>
                <option value="">Select Category</option>
                <option value="men's clothing">Menswear</option>
                <option value="women's clothing">Womens Wear</option>
                <option value="electronics">Electronics</option>
                <option value="jewelery">Jewellery</option>
            </select>

            <div className="product-container">

                {filteredProducts.map((product) => (
                    <div className="product-card" key={product.id}>

                        <img src={product.image} alt={product.title} />

                        <h3>{product.title}</h3>

                        <p>Price: ${product.price}</p>

                        <p>Category: {product.category}</p>

                        <p>Rating: ⭐ {product.rating.rate}</p>

                    </div>
                ))}

            </div>

        </div>
    );
}


