import React, { Component } from 'react'
import aboutIamge from './../assets/images/about.svg'

export default class About extends Component {
  render() {
    return <>

    <section className='vh-100 align-content-center container'>
        <div className="row">
            <div className="col-md-6">
                <div>
                    <img src={aboutIamge} alt="about image" />
                </div>
            </div>
            <div className="col-md-6">
                <div>
                    <h2>Light, fast & responsive</h2>
                    <p>This template is ready to use, so you don't need to change anything at a component level, unless you want to customize the default styling.</p>
                    <div className="row">
                        <div className="col-md-6">
                            <div>
                                <div>
                                    <img src={aboutIamge} className='w-25' alt="" />
                                </div>
                                <h4>Why Antd?</h4>
                                <p>Ant Design is a React UI library that has a lot of easy-to-use components for building elegant UI.</p>
                            </div>
                        </div>
                        <div className="col-md-6">
                              <div>
                                <div>
                                    <img src={aboutIamge} className='w-25' alt="" />
                                </div>
                                <h4>Why styled-components?</h4>
                                <p>Styled Components gives you total control over your components.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

    </section>
    
    
    
    </>
  }
}
