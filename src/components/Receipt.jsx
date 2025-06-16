import React from 'react'
import speedaxLogo from "../assets/SpeedaxLogo.png";
import vectorImg from "../assets/vectorImg.png";
import qrCode from '../assets/qrCode.png';
import appleStore from "../assets/appleStore.png";
import appStore from "../assets/appStore.png";

export default function Receipt() {
    const name = 'Rejoice';
    return (
        <div className='min-h-screen bg-gray-100 py-4 px-8 sm:py-8 sm:px-6 lg:px-8'>
            <div className='max-w-md mx-auto overflow-hidden'>
                {/* Header Section */}
                <div className='bg-white px-6 py-4 text-center'>
                    <div className='w-40 h-12 mx-auto mb-6 flex items-center justify-center'>
                        <img
                            src={speedaxLogo}
                            alt="Speedax Logo"
                            className='max-w-full max-h-full object-contain'
                        />
                    </div>
                </div>

                {/* Vector Image Section */}
                <div className='px-6 py-4 text-center'>
                    <div className='w-48 h-32 mx-auto flex items-center justify-center'>
                        <img
                            src={vectorImg}
                            alt="Receipt illustration"
                            className='max-w-full max-h-full object-contain'
                        />
                    </div>
                </div>

                {/* Content Section */}
                <div className='px-6 pb-8 bg-white'>
                    {/* Welcome Header */}
                    <h3 className='text-[#5340CD] font-bold text-lg mb-4'>
                        Welcome to Speedax!!!
                    </h3>

                    {/* Greeting */}
                    <p className='font-semibold text-[#252525]'>
                        Hi {name},
                    </p>

                    {/* Description */}
                    <p className='text-sm text-[#797979] mb-4 leading-relaxed'>
                        We're thrilled to have you on board! With Speedax, you now have access to
                        seamless cross-border transfers, real-time currency swaps, secure digital
                        wallets, and so much more—all at your fingertips.
                    </p>

                    {/* Features List */}
                    <p className='font-semibold text-[#252525]'>
                        Here's what you can do today:
                    </p>
                    <ul className='text-sm text-[#797979] mb-6 space-y-1'>
                        <li className='flex items-start'>
                            <span className='mr-2'>✅</span>
                            <span>Send & receive money across Africa</span>
                        </li>
                        <li className='flex items-start'>
                            <span className='mr-2'>✅</span>
                            <span>Top up airtime or data instantly</span>
                        </li>
                        <li className='flex items-start'>
                            <span className='mr-2'>✅</span>
                            <span>Pay bills or generate a virtual card</span>
                        </li>
                        <li className='flex items-start'>
                            <span className='mr-2'>✅</span>
                            <span>Swap currencies effortlessly</span>
                        </li>
                    </ul>

                    {/* Divider */}
                    <div className='border-b-2 border-gray-300 mb-6'></div>

                    {/* Pro Tips */}
                    <p className='font-semibold text-[#252525]'>
                        Pro tip:
                    </p>
                    <p className='text-sm text-[#797979] mb-6 leading-relaxed'>
                        Download the Speedax Mobile App now and enjoy secure, fast, and reliable
                        transactions wherever you are.
                        <br />
                        <span className='text-[#5340CD] font-medium'>
                            [Download Now] [Explore Dashboard]
                        </span>
                    </p>

                    {/* Contact Information */}
                    <p className='font-semibold text-[#252525]'>
                        Reach Us
                    </p>
                    <div className='text-sm text-[#797979]'>
                        <div className='flex flex-col sm:flex-row sm:items-center'>
                            <span className='font-medium min-w-0 sm:min-w-[4rem]'>Address:</span>
                            <span className='sm:ml-2'>NO. 9 George Akume way</span>
                        </div>
                        <div className='flex flex-col sm:flex-row sm:items-center'>
                            <span className='font-medium min-w-0 sm:min-w-[4rem]'>Call:</span>
                            <span className='text-[#5340CD] font-medium sm:ml-2'>+23480255739</span>
                        </div>
                        <div className='flex flex-col sm:flex-row sm:items-center'>
                            <span className='font-medium min-w-0 sm:min-w-[4rem]'>Email:</span>
                            <span className='text-[#5340CD] font-medium break-all sm:ml-2'>speedax345@gmail.com</span>
                        </div>
                    </div>
                    {/* footer */}
                    <div className='w-full mt-8 flex justify-between gap-4 relative'>
                        {/* scan QRCode */}
                        <div>
                            <p className='font-[700] text-[gray-700] text-[.8rem] pb-2'>Scan to Verify</p>
                            <div className='w-[90px]'>
                                <img src={qrCode} alt="QR Code" />
                            </div>
                        </div>
                        <div className='flex flex-col items-right justify-right relative'>
                            <p className='font-[700] text-[gray-700] text-[1rem] leading-[1] text-right pb-3 pt-7'>Download the <br /> Speedax App Today</p>
                            <div className='flex justify-end gap-x-3'>
                                {/* buttons but can ne change to react NavLinks later */}
                                <button className='w-[40%] block'>
                                    <img src={appleStore} alt="Download Speedax from Apple store" className='rounded' />
                                </button>
                                <button className='w-[40%] block'>
                                    <img src={appStore} alt="Download Speedax from Apple store" className='rounded' />
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}