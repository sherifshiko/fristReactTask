import React, { Component } from 'react'
import missionImage from './../assets/images/mission.svg'

export default class Mission extends Component {
  render() {
    return <>
    
        <section className='vh-100 align-content-center container'>
            <div className="row">
                <div className="col-md-6">
                    <div>
                        <h2 className='fs-1'>Ready made sections</h2>
                        <p className='fs-3 lead'>Landy comes with a set of ready to use sections to help you easily create a landing page for your own brand, with all the content your startup desires. In order to replace any dummy elements (text, image, etc..) all you need to do is go to content folder and input your real content.</p>
                    </div>
                </div>
                <div className="col-md-6">
                    <div>
                        <img src={missionImage} alt="mission image" />
                    </div>
                </div>
            </div>

        </section>
    
    </>
  }
}
