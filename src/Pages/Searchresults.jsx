import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link, useSearchParams } from 'react-router-dom';

function Searchresults() {
    const [searchParams] = useSearchParams();
    const searchTerm = searchParams.get("q") || "";  // get ?q=term from URL
    const [animeList, setAnimeList] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    useEffect(() => {
        const fetchSearchResults = async () => {
            try {
                const response = await axios.get(`https://api.tenrai.org/v1/anime?q=${searchTerm}&page=${currentPage}`);
                setAnimeList(response.data.data);
                setLastPage(response.data.pagination.last_visible_page || 1);
            } catch (error) {
                console.error('Error fetching search results:', error);
            }
        };

        if (searchTerm) {
            fetchSearchResults();
        }
    }, [searchTerm, currentPage]);

    return (
        <div className="page-content">
            <section className="trending p-40">
                <div className="container-fluid">
                    <div className="row">
                        <div className="col-xxl-12">
                            <h2 className="h-30 color-white mb-20">Search Results for: "{searchTerm}"</h2>
                            <p className="sm-title mb-40">{animeList.length} items</p>
                            <div className="row">
                                {animeList.map((anime) => (
                                    <div className="col-md-4 col-sm-6 mb-40" key={anime.mal_id}>
                                        <div className="card st-2 m-0">
                                            <div className="img-block mb-20" style={{ maxHeight: "560px" }}>
                                                <img src={anime.images.jpg.large_image_url} alt={anime.title_english} style={{ height: "560px", objectFit: "cover" }} />
                                                <Link to={`/animedetails/${anime.mal_id}`} className="cus-btn light">
                                                    View Details
                                                    <i className="far fa-play" />
                                                </Link>
                                            </div>
                                            <div className="content">
                                                <h4 className="h-24 color-white bold">{anime.title_english || anime.title}</h4>
                                                <ul className="tag unstyled">
                                                    <li>{anime.genres.map(genre => genre.name).join(', ')}</li>
                                                    <li>{anime.year || 'N/A'}</li>
                                                    <li>EP-{anime.episodes || 'N/A'}</li>
                                                    <li className="icon"><i className="fas fa-star" /></li>
                                                    <li>{anime.score || 'N/A'}</li>
                                                </ul>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Pagination Controls */}
                            {lastPage > 1 && (
                                <ul className="pagination unstyled d-flex gap-2 mt-4">
                                    <li>
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
                                            disabled={currentPage === 1}
                                        >
                                            <i className="fas fa-chevron-left"></i> Prev
                                        </button>
                                    </li>
                                    <li>
                                        <button className="active">
                                            Page {currentPage}
                                        </button>
                                    </li>
                                    <li>
                                        <button
                                            onClick={() => setCurrentPage(prev => Math.min(prev + 1, lastPage))}
                                            disabled={currentPage === lastPage}
                                        >
                                            Next <i className="fas fa-chevron-right"></i>
                                        </button>
                                    </li>
                                </ul>
                            )}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Searchresults;
