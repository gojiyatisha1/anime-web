import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';

function Animes() {
    const [topAnimes, setTopAnimes] = useState([]);
    const [animeList, setAnimeList] = useState([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);

    // Fetch Top Rated Animes (Left Side)
    useEffect(() => {
        const fetchTopAnimes = async () => {
            try {
                const response = await axios.get('https://api.tenrai.org/v1 /top/anime');
                setTopAnimes(response.data.data);
            } catch (error) {
                console.error('Error fetching top anime data:', error);
            }
        };
        fetchTopAnimes();
    }, []);

    // Fetch Anime List with Pagination (Right Side)
    useEffect(() => {
        const fetchAnimeList = async () => {
            try {
                const response = await axios.get(`https://api.tenrai.org/v1/anime?page=${currentPage}`);
                setAnimeList(response.data.data);
                setLastPage(response.data.pagination.last_visible_page);
            } catch (error) {
                console.error('Error fetching anime list:', error);
            }
        };
        fetchAnimeList();
    }, [currentPage]);

    return (
        <div className="page-content">
            <section className="trending p-40">
                <div className="container-fluid">
                    <div className="row">
                        {/* LEFT - Top Rated Animes */}
                        <div className="col-xxl-3">
                            <div className="row">
                                <div className="col-xxl-12 col-xl-8">
                                    <div className="top-anime mb-12">
                                        <h2 className="h-30 bold color-white mb-12">Top Rated Anime</h2>
                                        <p className="sec sm mb-24">Based on your filter</p>
                                        <div className="row">
                                            {topAnimes.map((anime) => (
                                                <div className="col-xxl-12 col-md-6" key={anime.mal_id}>
                                                    <Link to={`/animedetails/${anime.mal_id}`} className="anime-card mb-12">
                                                        <img src={anime.images.webp.large_image_url} alt={anime.title_english || anime.title} width="100px" />
                                                        <div className="text-block">
                                                            <div className="sm-title">
                                                                <h6 className="color-white">{anime.title_english || anime.title}</h6>
                                                                <p className="color-medium-gray sm sec">{anime.type}</p>
                                                            </div>
                                                            <ul className="tag unstyled">
                                                                <li>{anime.genres.map(genre => genre.name).join(', ')}</li>
                                                                <li>{anime.year || 'N/A'}</li>
                                                                <li className="icon"><i className="fas fa-star" /></li>
                                                                <li>{anime.score || 'N/A'}</li>
                                                            </ul>
                                                        </div>
                                                    </Link>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* RIGHT - Anime List with Pagination */}
                        <div className="col-xxl-9">
                            <p className="sm-title mb-40">{animeList.length} items</p>
                            <div className="row">
                                {animeList.map((anime) => (
                                    <div className="col-md-4 col-sm-6 mb-40" key={anime.mal_id}>
                                        <div className="card st-2 m-0">
                                            <div className="img-block mb-20" style={{ maxHeight: "560px" }}>
                                                <img src={anime.images.jpg.large_image_url} alt={anime.title} style={{ height: "560px" }} />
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
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default Animes;
