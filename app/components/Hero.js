import Image from 'next/image'
import React from 'react'

export default function Hero() {
    return (
        <>
            <div className="container padding-tb-60">
                <div className="row">
                    <div className="col-lg-6">
                        <div className="hero-content">
                            <h1 className="hero-content-title" >
                                Explore Rivon's impact on your
                            </h1>
                            <p className='hero-content-text' >
                                Elevate your business with Rivon, a dependable solution you can count on. We offer swift and dedicated support, freeing you to prioritize what's important. Leave the rest to us.
                            </p>
                            <div className="hero-content-btn">
                                <a className='btn btn-light-dark' href="">View Demos</a>
                                <a className='btn  buy-now' href="">Buy Now</a>
                            </div>
                        </div>
                    </div>
                    <div className="col-lg-6">
                        <img
                            src="/images/main.png" alt="main-img" style={{ maxWidth: "100%", height: "auto" }} />
                    </div>
                </div>
            </div>
        </>
    )
}
