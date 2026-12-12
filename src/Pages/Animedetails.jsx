import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

function Animedetails() {
    const { id } = useParams();
    const [anime, setAnime] = useState(null);

    useEffect(() => {
        const fetchAnimeDetails = async () => {
            try {
                const response = await axios.get(`https://api.tenrai.org/v1/anime/${id}`);
                setAnime(response.data.data);
            } catch (error) {
                console.error('Error fetching anime details:', error);
            }
        };

        fetchAnimeDetails();
    }, [id]);

    if (!anime) return <p className="text-white p-5">Loading...</p>;

    return (
        <>
            <div>
                {/* Hero Banner Start */}
                <div className="p-40">
                    <div className="container-fluid">
                        <div className="row">
                            <div className="col-xxl-12 col-lg-5 mb-lg-0 mb-24">
                                <section className="comming-soon p-40">
                                    <div className="container-fluid">
                                        <div className="content">
                                            <img src={anime.images.jpg.large_image_url} alt={anime.title} />
                                            <div className="details">
                                                <h2 className="h-40 bold color-white mb-12">{anime.title_english || anime.title}</h2>
                                                <p className="color-medium-gray mb-24">{anime.synopsis || 'No description available.'}</p>
                                                <ul className="tag unstyled mb-24">
                                                    <li>{anime.genres.map(g => g.name).join(', ')}</li>
                                                    <li>{anime.year || 'N/A'}</li>
                                                    <li>EP-{anime.episodes || 'N/A'}</li>
                                                    <li className="icon"><i className="fas fa-star" /></li>
                                                    <li>{anime.score || 'N/A'}</li>
                                                </ul>
                                                <h4 className="h-20 bold color-white mb-16">Trailer</h4>
                                                <a
                                                    href={anime.trailer.url || "#"}
                                                    target="_blank"
                                                    rel="noreferrer"
                                                    className="cus-btn primary"
                                                >
                                                    <i className="far fa-play" />
                                                    Watch Trailer
                                                </a>
                                            </div>
                                        </div>
                                    </div>
                                </section>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Main Content */}
                <div className="page-content">
                    <section className="movie-detail p-40">
                        <div className="container-fluid">
                            <div className="row">
                                <div className="col-xxl-8 col-xl-8 col-lg-9 mb-lg-0 mb-24">
                                    <div className="name-rating mb-24">
                                        <h2 className="h-30 bold color-white">{anime.title}</h2>
                                        <div className="rating">
                                            <span className="h-24 color-white">
                                                {anime.score || 'N/A'}
                                                <svg xmlns="http://www.w3.org/2000/svg" width={32} height={32} fill="none">
                                                    <path d="M16.0001 23.027L21.5334 26.3737C22.5468 26.987 23.7868 26.0803 23.5201 24.9337L22.0534 18.6403L26.9468 14.4003C27.8401 13.627 27.3601 12.1603 26.1868 12.067L19.7468 11.5203L17.2268 5.57367C16.7734 4.49367 15.2268 4.49367 14.7734 5.57367L12.2534 11.507L5.81343 12.0537C4.6401 12.147 4.1601 13.6137 5.05343 14.387L9.94676 18.627L8.4801 24.9203C8.21343 26.067 9.45343 26.9737 10.4668 26.3603L16.0001 23.027Z" fill="#EEAA0F" />
                                                </svg>
                                            </span>
                                            <span className="h-24 color-white">({anime.scored_by || 0})</span>
                                        </div>
                                    </div>
                                    <ul className="tag unstyled mb-24">
                                        <li>{anime.rating || 'N/A'}</li>
                                        <li>{anime.status}</li>
                                        <li>{anime.aired?.prop?.from?.year || 'N/A'}</li>
                                        <li>{anime.type}</li>
                                        <li>{anime.duration}</li>
                                    </ul>
                                    <h5 className="h-24 color-white mb-16 bold">About the Story</h5>
                                    <p className="sec color-white mb-24">{anime.background || anime.synopsis}</p>
                                    <p className="sec color-white mb-16"><span className="color-medium-gray">Episodes:</span> {anime.episodes}</p>
                                    <p className="sec color-white mb-16"><span className="color-medium-gray">Source:</span> {anime.source}</p>
                                    <p className="sec color-white mb-30"><span className="color-medium-gray">Season:</span> {anime.season || 'N/A'}</p>
                                    <a
                                        href={anime.url}
                                        className="cus-btn primary"
                                        target="_blank"
                                        rel="noreferrer"
                                    >
                                        <i className="far fa-play" />
                                        View on MyAnimeList
                                    </a>
                                </div>

                                <div className="col-xxl-3 col-xl-4 col-lg-3">
                                    <div className="about">
                                        <h3 className="h-30 bold color-white mb-24">About</h3>
                                        <p className="sec color-white mb-8"><span className="color-medium-gray">Type:</span> {anime.type}</p>
                                        <p className="sec color-white mb-8"><span className="color-medium-gray">Studio:</span> {anime.studios?.[0]?.name || 'N/A'}</p>
                                        <p className="sec color-white mb-8"><span className="color-medium-gray">Aired:</span> {anime.aired?.string || 'N/A'}</p>
                                        <p className="sec color-white mb-8"><span className="color-medium-gray">Status:</span> {anime.status}</p>
                                        <p className="sec color-white mb-8"><span className="color-medium-gray">Country:</span> Japan</p>
                                        <p className="sec color-white mb-24"><span className="color-medium-gray">Duration:</span> {anime.duration}</p>
                                        <div className="categorie">
                                            <p className="sec color-medium-gray">Genre:</p>
                                            <ul className="categorie-list unstyled">
                                                {anime.genres.map((genre) => (
                                                    <li key={genre.mal_id}><a href="#">{genre.name}</a></li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>
                            </div>
                            <div className="line" />
                        </div>
                    </section>
                </div>
            </div>
        </>
    );
}

export default Animedetails;
