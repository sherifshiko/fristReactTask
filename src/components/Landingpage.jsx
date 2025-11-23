import React, { Component } from 'react'
import landingpageImage from './../assets/images/developer.svg'

export default class Landingpage extends Component {
  render() {
    return <>

        <section className='container vh-100 align-content-center'>
            <div className="row">
            <div className="col-md-6">
                <div className=''>
                    <h2>Landing page template for developers & startups</h2>
                    <p>Beautifully designed templates using React.js, ant design and styled-components! Save weeks of time and build your landing page in minutes.</p>

                    <div className='d-flex  gap-3'>
                        <button className='btn btn-primary btn-blue'>Explore</button>
                        <button className='btn btn-lighter'>Learn more</button>
                    </div>
                </div>
            </div>
            <div className="col-md-6">
                <div>
                    <img src={landingpageImage} alt="landing page image" />
                </div>
            </div>
        </div>
        </section>
    
    
    </>
  }
}
