import React, { Component } from 'react'
import productImage from './../assets/images/product.svg'

export default class Product extends Component {
    render() {
        return <>

            <section className='vh-100 align-content-center container'>
                <div className="row">
                    <div className="col-md-6">
                        <div>
                            <img src={productImage} alt="product image" />
                        </div>
                    </div>
                    <div className="col-md-6">
                        <div>
                            <h2 className='fs-1'>That's about it!</h2>
                            <p className='fs-3 lead'>If you are familiar with React, or SPA frameworks in general, there shouldn't be any confusing parts about this template. if not, you can always reach out to me and I'll try me best to answer your questions.</p>
                        </div>
                    </div>
                </div>

            </section>



        </>
    }
}
