import React from 'react';
import Image from 'next/image';

export default function Navbar() {
    return (
        <>
            <nav className="navbar navbar-expand-lg bg-body-tertiary">
                <div className="container my-4 ">
                    <a className="navbar-brand" href="#">
                        <Image
                            src="/images/logo.png"
                            alt="logo-img"
                            width={180}   // still required, but acts as intrinsic width
                            height={0}    // overridden
                            style={{
                                maxWidth: "180px",
                                height: "auto",
                                width: "100%",    
                            }}
                        />

                    </a>
                    <button className="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navbarSupportedContent" aria-controls="navbarSupportedContent" aria-expanded="false" aria-label="Toggle navigation">
                        <span className="navbar-toggler-icon"></span>
                    </button>
                    <div className="collapse navbar-collapse" id="navbarSupportedContent">
                        <ul className="navbar-nav mx-auto mb-2 mb-lg-0">
                            <li className="nav-item">
                                <a className="nav-link fw-500 px-3 " aria-current="page" href="#">Home</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-500 px-3" href="#">Demos</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-500 px-3 "  href="#">Templates</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-500 px-3" href="#">Docs</a>
                            </li>
                            <li className="nav-item">
                                <a className="nav-link fw-500 px-3 " href="#">Support</a>
                            </li>
                            

                            
                        </ul>

                        <button className="btn btn-light-dark" >Purchase Now</button>

                    </div>
                </div>
            </nav>
        </>
    )
}
