import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

function Header() {
    const [searchQuery, setSearchQuery] = useState('');
    const navigate = useNavigate();

    const handleSearchSubmit = (e) => {
        e.preventDefault();
        if (searchQuery.trim() !== '') {
            navigate(`/search?q=${searchQuery.trim()}`);
        }
    };

    return (
        <div>
            {/* Header Area Start */}
            <header className="large-screens">
                <div className="container-fluid">
                    <nav className="navbar navbar-expand-lg p-0">
                        <div className="collapse navbar-collapse" id="mynavbar">
                            <Link to="/" className="navbar-brand m-0 p-0">
                                <img alt="logo" src="../assets/media/logo.png" />
                            </Link>
                            <ul className="navbar-nav m-0">
                                <li className="menu-item"><Link to="/">Home</Link></li>
                                <li className="menu-item"><Link to="/animes">Listing</Link></li>
                                <li className="menu-item"><Link to="/categories">Categories</Link></li>
                            </ul>
                            <div className="right-nav">
                                <div className="search-block">
                                    <form className="input-group search-bar" onSubmit={handleSearchSubmit}>
                                        <button className="search" type="submit">
                                            <i className="far fa-search search-icon" />
                                        </button>
                                        <input
                                            type="text"
                                            placeholder="Search..."
                                            value={searchQuery}
                                            onChange={(e) => setSearchQuery(e.target.value)}
                                            required
                                        />
                                    </form>
                                </div>
                            </div>
                        </div>
                    </nav>
                </div>
            </header>
        </div>
    );
}

export default Header;
