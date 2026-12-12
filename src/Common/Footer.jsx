
import React from 'react'
import { Link } from 'react-router-dom'

function Footer() {
    return (
        <>
            {/* Footer Area Start */}
            <footer>
                <div className="container-fluid">
                    <div className="footer-main">
                        <div className="footer-info">
                            <div className="footer-about">
                                <div className="logo mb-40">
                                    <a href="/">
                                        <img
                                            src="../assets/media/logo.png"
                                            alt="Anime Web Logo"
                                        />
                                    </a>
                                </div>

                                <p className="light-gray h-20 light mb-32">
                                    Stay connected with us and lets know
                                    <br />
                                    more stories about new movies and
                                    <br />
                                    More Explorer Us for get it
                                </p>
                            </div>

                            <div className="list">
                                <h5 className="h-24 bold color-white mb-24">
                                    Quick Links
                                </h5>

                                <ul className="link unstyled">
                                    <li><Link to="/">Home</Link></li>
                                    <li><Link to="/animes">Animes</Link></li>
                                    <li><Link to="/categories">Categories</Link></li>
                                </ul>
                            </div>
                        </div>
                    </div>

                    <p className="color-white text-center copyright">
                        All rights reserved by Vivid ©2025.
                    </p>
                </div>
            </footer>
            {/* Footer Area End */}

            {/* Modal Popup Area Start */}
            <div
                className="modal fade"
                id="videoModal"
                role="dialog"
                aria-hidden="true"
            >
                <div className="modal-dialog" role="document">
                    <div className="modal-content">
                        <div className="top_bar">
                            <h4 className="modal-title">
                                Demon Slayer Season 4
                            </h4>

                            <button
                                type="button"
                                className="close"
                                id="closeVideoModalButton"
                                data-dismiss="modal"
                                aria-label="Close"
                            >
                                <span aria-hidden="true">
                                    <i className="fas fa-times" />
                                    <b>Close</b>
                                </span>
                            </button>
                        </div>

                        <div className="modal-body">
                            <video controls title="Video">
                                <source
                                    src="assets/media/video/movie-video.mp4"
                                    type="video/mp4"
                                />
                            </video>
                        </div>
                    </div>
                </div>
            </div>
            {/* Modal Popup Area End */}
        </>
    )
}

export default Footer
