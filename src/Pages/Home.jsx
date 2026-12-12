import axios from 'axios';
import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom';

function Home() {
    const [genres, setGenres] = useState([]);
    const [topAnimes, setTopAnimes] = useState([]);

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


    // Fetch Top Rated Animes (Left Side)
    useEffect(() => {
        const fetchTopAnimes = async () => {
            try {
                const response = await axios.get('https://api.tenrai.org/v1/top/anime');
                setTopAnimes(response.data.data);
            } catch (error) {
                console.error('Error fetching top anime data:', error);
            }
        };
        fetchTopAnimes();
    }, []);

    return (
        <>

            <div>
                {/* Hero Banner Start */}
                <div className="hero-banner-1 p-40">
                    <div className="container-fluid">
                        <div className="row">
                            {/* Main Large Banner */}
                            <div className="col-xxl-8 mb-30 mb-xxl-0">
                                {topAnimes[0] && (
                                    <div className="anime-card">
                                        <div className="content">
                                            <img src="assets/media/logo/logo-1.png" className="logo" alt="" />
                                            <h2 className="h-40 bold color-white mb-16">{topAnimes[0].title}</h2>
                                            <ul className="tag unstyled mb-16">
                                                <li>{topAnimes[0].rating || 'N/A'}</li>
                                                <li>HD</li>
                                                <li>{topAnimes[0].year || 'N/A'}</li>
                                                <li>Anime</li>
                                                <li>{topAnimes[0].duration || 'N/A'}</li>
                                            </ul>
                                            <p className="color-white mb-32">
                                                <b className="color-medium-gray">Score:</b> {topAnimes[0].score || 'N/A'}
                                            </p>
                                            <div className="btn-block">
                                                <a href="#" className="cus-btn primary">
                                                    <i className="far fa-play" />
                                                    Play
                                                </a>
                                                <Link to={`/animedetails/${topAnimes[0].mal_id}`} className="cus-btn sec">
                                                    <i className="fal fa-info-circle" />
                                                    More info
                                                </Link>
                                            </div>
                                        </div>
                                    </div>
                                )}
                            </div>

                            {/* Small Right Side Banners */}
                            <div className="col-xxl-4">
                                <div className="row">
                                    {[1, 2].map((i) => (
                                        topAnimes[i] && (
                                            <div className="col-xxl-12 col-xl-6 col-12" key={topAnimes[i].mal_id}>
                                                <div className="anime-sm-card mb-30">
                                                    <img src={topAnimes[i].images.jpg.large_image_url} className="br-12" alt={topAnimes[i].title_english} style={{height:"300px"}} />
                                                    <div className="content">
                                                        <h4 className="h-30 color-white mb-8">{topAnimes[i].title_english}</h4>
                                                        <ul className="tag unstyled mb-16">
                                                            <li>{topAnimes[i].year || 'N/A'}</li>
                                                            <li className="sec">{topAnimes[i].rating || '18+'}</li>
                                                            <li>{topAnimes[i].episodes ? `${topAnimes[i].episodes} EPs` : 'Anime'}</li>
                                                            <li>Anime</li>
                                                        </ul>
                                                        <p className="sm color-medium-gray">{topAnimes[i].synopsis?.slice(0, 100)}...</p>
                                                        <Link to={`/animedetails/${topAnimes[i].mal_id}`} className="cus-btn primary space">
                                                            <i className="far fa-play" />
                                                            Play
                                                        </Link>
                                                    </div>
                                                </div>
                                            </div>
                                        )
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Hero Banner End */}

                {/* Main Content Start */}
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
                    {/* Categories Area End */}
                    {/* trending Area Start */}
                    <section className="trending p-40">
                        <div className="container-fluid">
                            <div className="heading mb-32 d-flex justify-content-between align-items-center">
                                <h2 className="h-40 bold">Trending Shows</h2>
                                <a href="/anime-listing" className="light-btn primary">View All <i className="far fa-chevron-right" /></a>
                            </div>
                            <div className="row">
                                {topAnimes.slice(0, 8).map((anime, index) => (
                                    <div className="col-xxl-3 col-xl-4 col-sm-6 mb-30" key={anime.mal_id}>
                                        <div className="card">
                                            <div className="img-block mb-30" style={{ maxHeight: "560px" }}>
                                                <img
                                                    src={anime.images.jpg.large_image_url}
                                                    alt={anime.title_english || anime.title}
                                                    style={{ width: '100%', height: '560px', borderRadius: '10px' }}
                                                />
                                                <a href={`/animedetails/${anime.mal_id}`} className="cus-btn light">
                                                    Stream Now
                                                    <i className="far fa-play" />
                                                </a>
                                            </div>
                                            <div className="content d-flex align-items-center justify-content-between">
                                                <div className="list">{index + 1}</div>
                                                <div className="name">
                                                    <h4 className="h-24 color-white bold mb-1">{anime.title_english || anime.title}</h4>
                                                    <h6 className="h-20 color-medium-gray">
                                                        {anime.genres.map(genre => genre.name).join(', ') || 'N/A'}
                                                    </h6>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </section>

                    {/* treading Area End */}
                </div>
                {/* Main Content End */}
            </div>

        </>
    )
}

export default Home