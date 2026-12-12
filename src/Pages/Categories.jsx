import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Categories() {
    const [genres, setGenres] = useState([]);

    useEffect(() => {
        const fetchGenres = async () => {
            try {
                const response = await axios.get('https://api.tenrai.org/v1/genres/anime');
                setGenres(response.data.data.slice(0, 8));
            } catch (error) {
                console.error('Error fetching genres:', error);
            }
        };
        fetchGenres();
    }, []);

    // Optional: Generate placeholder images for demo purposes
    const getImage = (index) => `assets/media/categories/Img-${(index % 8) + 1}.png`;

    return (
        <div className="page-content">
            <section className="categories p-40">
                <div className="container-fluid">
                    <div className="row">
                        {genres.map((genre, index) => (
                            <div className="col-xxl-3 col-sm-6 mb-30" key={genre.mal_id}>
                                <Link to={`/genre/${genre.mal_id}`} className="categorie-item">
                                    <img src={getImage(index)} alt={genre.name} />
                                    <div className="content">
                                        <h2 className="h-36 mb-1 color-white">{genre.name}</h2>
                                        <span className="h-20 color-medium-gray">Explore Animes</span>
                                    </div>
                                </Link>
                            </div>
                        ))}
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Categories;
