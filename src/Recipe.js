import React, { Component } from "react";
import './recipe.css';
class Recipe extends Component {
    constructor(props) {
        super(props);
        this.state = {
            activeCategory: 'All',
            recipes: [
                {
                    id: 1,
                    title: 'Ghee Roast Dosa',
                    category: 'Breakfast', 
                    time: '15mins',
                    image: 'https://images.unsplash.com/photo-1668236543090-82eba5ee5976?w=400&q=80',
                    desc: 'Crispy, paper-thin golden crepes made of fermented rice batter, brushed generously with pure ghee, served with coconut chutney and sambar.'
                },
                {
                    id: 2,
                    title: 'Thalassery / Ambur Mutton Biryani',
                    category: 'Main Course',
                    time: '50 mins',
                    image: 'https://png.pngtree.com/thumb_back/fh260/background/20240328/pngtree-mutton-biryani-meal-in-a-plate-on-table-image_15645442.jpg',
                    desc: 'Fragrant Seeraga Samba rice cooked with tender pieces of mutton, spices, mint, and coriander in authentic Ambur style.'
                },
                {
                    id: 3,
                    title: 'Elaneer Payasam',
                    category: 'Desserts',
                    time: '20 mins',
                    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrPAHJ1-KDkKXr1zXEH9eDw8qD0Yq6ul8kFg&s',
                    desc: 'A refreshing, chilled traditional dessert made with tender coconut pulp, fresh coconut milk, and sweetened condensed milk.'
                },
                {
                    id: 4,
                    title: 'Venn Pongal with Sambar',
                    category: 'Breakfast',
                    time: '25 mins',
                    image: 'https://www.spiceindiaonline.com/wp-content/uploads/2014/01/Ven-Pongal-3.jpg',
                    desc: 'Comfort food made of rice and moong dal, seasoned with black pepper, cumin, ginger, and fried cashews in hot ghee.'
                },
                {
                    id: 5,
                    title: 'Madurai Bun Parotta',
                    category: 'Main Course',
                    time: '40 mins',
                    image: 'https://media-assets.swiggy.com/swiggy/image/upload/f_auto,q_auto,fl_lossy/2c35cb035a567ef0b198cfa7e07d153f',
                    desc: 'Famous street food from Madurai. Soft, multi-layered, flaky spiral bread that pairs perfectly with spicy chicken or veg chalna.'
                },
                {
                    id: 6,
                    title: 'Paal Payasam',
                    category: 'Desserts',
                    time: '35 mins',
                    image: 'https://c.ndtvimg.com/2020-10/gaohk1gg_kheer_625x300_23_October_20.jpg',
                    desc: 'Rich and creamy slow-cooked festival dessert made with rice, milk, sugar, and garnished with roasted raisins.'
                }
            ]
        };
    } 

    setCategory = (categoryName) => {
        this.setState({ activeCategory: categoryName });
    };

    render() {
        const { activeCategory, recipes } = this.state;
        const filteredRecipes = activeCategory === 'All' ? recipes : recipes.filter(recipe => recipe.category === activeCategory);
        const categories = ['All', 'Breakfast', 'Main Course', 'Desserts'];

        return (
            <div className="app-container">
                <header className="recipe-header">
                    <h1>South Indian Cuisine</h1>
                    <p>Traditional and authentic flavours from the streets of Madurai to Chennai homes</p>

                    <div className="filter-buttons">
                        {categories.map((cat) => (
                            <button
                                key={cat}
                                className={`filter-btn ${activeCategory === cat ? 'active' : ''}`}
                                onClick={() => this.setCategory(cat)}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>
                </header>

                <main className="recipe-grid">
                    {filteredRecipes.map((recipe) => (
                        <article key={recipe.id} className="recipe-card">
                            <div className="card-image-wrapper">
                                <img src={recipe.image} alt={recipe.title} className="card-img" />
                                <span className="class-badge">{recipe.category}</span>
                            </div>
                            <div className="card-body">
                                <span className="card-time">⏱️ {recipe.time}</span>
                                <h2 className="card-title">{recipe.title}</h2>
                                <p className="card-description">{recipe.desc}</p>
                            </div>
                        </article>
                    ))}
                </main>
            </div>
        );
    }
} 

export default Recipe;