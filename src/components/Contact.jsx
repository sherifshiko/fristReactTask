import React, { Component } from 'react'

export default class Contact extends Component {
    render() {
        return <>

            <section className='vh-100 align-content-center container'>
                <div className="row">
                    <div className="col-md-6">
                        <div>
                            <h2 className='fs-1'>Contact form</h2>
                            <p className='fs-3 lead'>The following form demonstrates form validation in action. Contact form component reduces the amount of time it is being re-rendered by the user as it embraces uncontrolled form validation to reduce any unnecessary performance penalty.</p>
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div>
                            <form>
                                <div className="mb-3">
                                    <label htmlFor="Name" className="form-label">Name</label>
                                    <input type="text" placeholder='Name' className="form-control" id="Name" aria-describedby="emailHelp" />
                                </div>

                                <div className="mb-3">
                                    <label htmlFor="exampleInputEmail1" className="form-label">Email</label>
                                    <input type="email" placeholder='Email' className="form-control" id="exampleInputEmail1" aria-describedby="emailHelp" />
                                </div>

                                <div className="form-floating">
                                    <label htmlFor="floatingTextarea2">Massage</label>
                                    <textarea className="form-control" placeholder="Massage" id="floatingTextarea2"></textarea>
                                </div>

                                <button type="submit" className="btn btn-primary btn-blue m-5">Submit</button>
                            </form>
                        </div>
                    </div>
                </div>

            </section>

        </>
    }
}
