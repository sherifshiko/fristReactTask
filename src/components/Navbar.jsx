import React, { Component } from 'react'

export default class Navbar extends Component {
    render() {
        return <>

            <nav className="navbar navbar-expand-lg bg-white p-5  fs-3">
                <div className="container">
                    <a className="navbar-brand fs-1 fw-medium" href="#">Landy</a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav m-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link active" aria-current="page" href="#">About</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link mx-5" href="#">Mission</a>
                            </li>

                            <li className="nav-item">
                                <a className="nav-link" href="#">product</a>
                            </li>
                        </ul>
                        <div>
                            <button className='btn btn-primary btn-blue'>Contact</button>
                        </div>

                    </div>
                </div>
            </nav>

        </>
    }
}
