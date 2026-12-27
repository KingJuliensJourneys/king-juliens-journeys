import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import UnnamedSvg from './components/icons/UnnamedSvg.tsx'
import ImageLink from './components/ImageLink.tsx'
import ElementorButton from './components/ElementorButton.tsx'
import SectionHeading1 from './components/SectionHeading1.tsx'
import BackgroundSlideshow from './components/BackgroundSlideshow.tsx'
import ElementorFlexContainer from './components/ElementorFlexContainer.tsx'
import IconListDescription from './components/IconListDescription.tsx'
import PaymentOptions from './components/PaymentOptions.tsx'
import FooterCopyright from './components/FooterCopyright.tsx'
import WhatsAppButton from './components/WhatsAppButton.tsx'
import JourneyHero from './components/JourneyHero.tsx'
import JourneyAbout from './components/JourneyAbout.tsx'
import ImageWidgetCollection from './components/ImageWidgetCollection.tsx'
import AdventureBenefits from './components/AdventureBenefits.tsx'
import IconList from './components/IconList.tsx'
import NavigationWidget from './components/NavigationWidget.tsx'
import MediaCarouselSection from './components/MediaCarouselSection.tsx'

import { BrowserRouter as Router, Routes, Route, useLocation, Navigate } from 'react-router-dom';

function AppContent() {
    const location = useLocation();

    return (
        <>
        <body className={"home wp-singular page-template-default page page-id-3627 wp-custom-logo wp-embed-responsive wp-theme-triprex wp-child-theme-triprex-child elementor-default elementor-kit-1588 elementor-page elementor-page-3627 e--ua-blink e--ua-chrome e--ua-mac e--ua-webkit"}>
        <div data-elementor-id={"6513"} className={"elementor elementor-6513 elementor-location-header"}>
        <div className={"elementor-element elementor-element-8701e0d e-flex e-con-boxed e-con e-parent e-lazyloaded"} id={"main-header-area"}>
        <div className={"e-con-inner"}>
        <div className={"elementor-element elementor-element-acaeb90 e-con-full e-flex e-con e-child"}>
        <div className={"elementor-element elementor-element-f14b53e elementor-widget-mobile__width-initial elementor-widget__width-initial elementor-widget elementor-widget-image"} data-widget_type={"image.default"}>
        <div className={"elementor-widget-container"}>
        
                    <ImageLink imageId="0" />
                
        </div>
        </div>
        </div>
        <div className={"elementor-element elementor-element-1094b5e e-con-full e-flex e-con e-child"} id={"special-toggle-menu-ts"}>
        <NavigationWidget />
        </div>
        </div>
        </div>
        </div>
        <div className={"page-wrapper"}>
        <div className={"page-content-wrapper"}>
        <div data-elementor-id={"3627"} className={"elementor elementor-3627"}>
        <div className={"elementor-element elementor-element-845a273 e-con-full e-flex e-con e-parent e-lazyloaded"}>
        <div className={"elementor-background-video-container"}>
        <video className={"elementor-background-video-hosted"} role={"presentation"} src={"https://stephensonadventures.co.za/wp-content/uploads/2026/05/Header-Video-1-1.mp4"} autoPlay muted playsInline loop style={{width:"100%", height:"100%", objectFit:"cover"}}></video>
        
                    <ImageLink imageId="1" isOverlay={true} />
                
        </div>
        
                <JourneyHero />
            
        </div>
        <div className={"elementor-element elementor-element-335b195b e-flex e-con-boxed e-con e-parent e-lazyloaded"}>
        <JourneyAbout />
        </div>
        <div className={"elementor-element elementor-element-8fb2fa6 e-con-full e-flex e-con e-parent"}>
        
                    <SectionHeading1 dataId="0" />
                
        </div>
        <div className={"elementor-element elementor-element-5c5242c e-con-full e-flex e-con e-parent"}>
        <div className={"elementor-element elementor-element-8583c09 e-con-full e-flex e-con e-child"} style={{backgroundImage:'url("https://scontent-arn2-1.xx.fbcdn.net/v/t39.30808-6/937983048_29420167947648887_5371456191235329599_n.jpg?stp=dst-jpg_p394x394_tt6&_nc_cat=100&_nc_map=urlgen_bucketless&ccb=1-7&_nc_sid=e5c1b6&_nc_ohc=e_MIEDvo51EQ7kNvwHwh8zB&_nc_oc=AdrRggs9xTu_-qpY4xnyQQ1pFABVHRN1vOGU7NvDgCo8BQCo149oD6e0S4OT6mhgmxQ&_nc_zt=23&_nc_ht=scontent-arn2-1.xx&edm=AN6CN6oEAAAA&_nc_gid=0kkZPjOO3usmH2YgQDPP7Q&oh=00_AQb2iy9X6PLZuJHwGwUUp69qz45Arq24N6HkxekntvAuow&oe=6B363DA5")', backgroundSize:"cover", backgroundPosition:"60% 50%"}}>
        <span style={{position:"absolute", left:0, bottom:0, zIndex:2, padding:"4px 6px", fontSize:"10px", lineHeight:1.2, color:"#FFFFFF", background:"rgba(0,0,0,0.6)"}}>Photo: Kevin Thomas</span>
        <div className={"elementor-element elementor-element-3509481 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h4 className={"elementor-heading-title elementor-size-default"}>
        <a>
        Tours
        </a>
        </h4>
        </div>
        </div>
        <div className={"elementor-element elementor-element-1308650 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h6 className={"elementor-heading-title elementor-size-default"}>
        <a>
        Discover the beauty of Mpumalanga through unforgettable private and group tours, exploring breathtaking landscapes, scenic attractions and hidden gems across the region.
        </a>
        </h6>
        </div>
        </div>
        <div className={"elementor-element elementor-element-a6a0d50 elementor-align-center elementor-widget elementor-widget-button"} data-widget_type={"button.default"}>
        <div className={"elementor-widget-container"}>
        <div className={"elementor-button-wrapper"}>
        
                    <ElementorButton label={"VIEW "} />
                
        </div>
        </div>
        </div>
        </div>
        <div className={"elementor-element elementor-element-faff9c3 e-con-full e-flex e-con e-child"} style={{backgroundImage:'url("/assets/attachments/leopard.png"), url("/images/aceb68e1-c6ff-4c5a-a584-2db975be97f5.jpg")', backgroundSize:"cover, cover", backgroundPosition:"30% 50%, 0% 0%"}}>
        <div className={"elementor-element elementor-element-96d3c64 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h4 className={"elementor-heading-title elementor-size-default"}>
        <a>
        Safaris
        </a>
        </h4>
        </div>
        </div>
        <div className={"elementor-element elementor-element-451f866 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h6 className={"elementor-heading-title elementor-size-default"}>
        <a>
        Discover the magic of the African bush with unforgettable half-day, full-day and multi-day safari adventures, tailored to every journey.
        </a>
        </h6>
        </div>
        </div>
        <div className={"elementor-element elementor-element-3ec7e80 elementor-align-center elementor-widget elementor-widget-button"} data-widget_type={"button.default"}>
        <div className={"elementor-widget-container"}>
        <div className={"elementor-button-wrapper"}>
        
                    <ElementorButton label={"VIEW "} />
                
        </div>
        </div>
        </div>
        </div>
        <div className={"elementor-element elementor-element-2e9dfc8 e-con-full e-flex e-con e-child"}>
        <div className={"elementor-element elementor-element-abdf412 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h4 className={"elementor-heading-title elementor-size-default"}>
        <a>
        Transfer Services
        </a>
        </h4>
        </div>
        </div>
        <div className={"elementor-element elementor-element-5723239 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h6 className={"elementor-heading-title elementor-size-default"}>
        <a>
        Whether you're travelling solo or in a group, we provide safe, reliable and seamless transport to get you where you need to be, on time and in comfort.
        </a>
        </h6>
        </div>
        </div>
        <div className={"elementor-element elementor-element-2fb3caf elementor-align-center elementor-widget elementor-widget-button"} data-widget_type={"button.default"}>
        <div className={"elementor-widget-container"}>
        <div className={"elementor-button-wrapper"}>
        
                    <ElementorButton label={"VIEW "} />
                
        </div>
        </div>
        </div>
        </div>
        </div>
        <div className={"elementor-element elementor-element-8b78bf3 e-flex e-con-boxed e-con e-parent"}>
        
                    <SectionHeading1 dataId="1" />
                
        </div>
        <div className={"elementor-element elementor-element-547aa77 e-grid e-con-boxed e-con e-parent"}>
        
                <ImageWidgetCollection />
            
        </div>
        <div className={"elementor-element elementor-element-8303b0f e-flex e-con-boxed e-con e-parent"}>
        <div className={"e-con-inner"}>
        <div className={"elementor-element elementor-element-e603368 elementor-align-center elementor-widget elementor-widget-button"} data-widget_type={"button.default"}>
        <div className={"elementor-widget-container"}>
        <div className={"elementor-button-wrapper"}>
        
                    <ElementorButton label="VIEW ALL TOURS" />
                
        </div>
        </div>
        </div>
        <div className={"elementor-element elementor-element-e52a2a6 elementor-widget-divider--view-line elementor-widget elementor-widget-divider"} data-widget_type={"divider.default"}>
        <div className={"elementor-widget-container"}>
        <div className={"elementor-divider"}>
        <span className={"elementor-divider-separator"}></span>
        </div>
        </div>
        </div>
        </div>
        </div>
        <div className={"elementor-element elementor-element-b604197 e-flex e-con-boxed e-con e-parent"} id={"why-choose-us-section-analysis"}>
        <BackgroundSlideshow />
        
                <AdventureBenefits />
            
        </div>
        <div className={"elementor-element elementor-element-b6a5a98 e-con-full e-flex e-con e-parent"}>
        
                    <SectionHeading1 dataId="2" />
                
        </div>
        <div className={"elementor-element elementor-element-3579dd5 e-flex e-con-boxed e-con e-parent"}>
        
                <MediaCarouselSection
                    wrapperId="swiper-wrapper-e216425a2e3ef28f"
                    translateX={-1150}
                    transitionDuration={0}
                    bulletCount={3}
                    activeIndex={0}
                />
            
        </div>
        <div className={"elementor-element elementor-element-d06fe80 e-con-full e-flex e-con e-parent"}>
        <ElementorFlexContainer />
        <div className={"elementor-element elementor-element-11c5289 e-con-full e-flex e-con e-child"}>
        <div className={"elementor-element elementor-element-dcbddd3 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h4 className={"elementor-heading-title elementor-size-default"}>
        About Us
        </h4>
        </div>
        </div>
        <div className={"elementor-element elementor-element-b5be1e2 elementor-mobile-align-center elementor-align-center elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"} data-widget_type={"icon-list.default"}>
        <div className={"elementor-widget-container"}>
        
                <IconListDescription text="King Julien’s Journeys is a proudly Southern African tourism company creating unforgettable travel experiences for both local and international travellers." />
            
        </div>
        </div>
        </div>
        <div className={"elementor-element elementor-element-39060f8 e-con-full e-flex e-con e-child"}>
        <div className={"elementor-element elementor-element-5ba9a16 elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h4 className={"elementor-heading-title elementor-size-default"}>
        {`Services `}
        </h4>
        </div>
        </div>
        <div className={"elementor-element elementor-element-8a36305 elementor-mobile-align-center elementor-align-center elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"} data-widget_type={"icon-list.default"}>
        <div className={"elementor-widget-container"}>
        
                    <IconList dataId="0" />
                
        </div>
        </div>
        </div>
        <div className={"elementor-element elementor-element-6337870 e-con-full e-flex e-con e-child"}>
        <div className={"elementor-element elementor-element-f27ddba elementor-widget elementor-widget-heading"} data-widget_type={"heading.default"}>
        <div className={"elementor-widget-container"}>
        <h4 className={"elementor-heading-title elementor-size-default"}>
        Quick Links & Legal
        </h4>
        </div>
        </div>
        <div className={"elementor-element elementor-element-055cb1a elementor-mobile-align-center elementor-align-center elementor-icon-list--layout-traditional elementor-list-item-link-full_width elementor-widget elementor-widget-icon-list"} data-widget_type={"icon-list.default"}>
        <div className={"elementor-widget-container"}>
        
                    <IconList dataId="1" />
                
        </div>
        </div>
        </div>
        <PaymentOptions />
        </div>
        <div className={"elementor-element elementor-element-12d514bb e-flex e-con-boxed e-con e-parent"}>
        
                <FooterCopyright year={2026} />
            
        </div>
        </div>
        </div>
        </div>
        <div className={"qlwapp"} style={{"--qlwapp-scheme-font-family":"inherit", "--qlwapp-scheme-font-size":"18px", "--qlwapp-scheme-icon-size":"60px", "--qlwapp-scheme-icon-font-size":"24px", "--qlwapp-scheme-box-max-height":"400px", "--qlwapp-scheme-brand":"#25d366", "--qlwapp-scheme-text":"#ffffff", "--qlwapp-scheme-text-secondary":"#303030", "--qlwapp-scheme-contact-role-color":"inherit", "--qlwapp-scheme-contact-name-color":"inherit", "--qlwapp-scheme-contact-availability-color":"inherit", "--qlwapp-scheme-box-message-word-break":"break-all", "--qlwapp-button-notification-bubble-animation":"none"}}>
        <div className={"qlwapp__container qlwapp__container--bottom-left qlwapp__container--rounded"}>
        
                <WhatsAppButton label="Let Us Help" />
            
        </div>
        </div>
        <span id={"elementor-device-mode"} className={"elementor-screen-only"}></span>
        <UnnamedSvg />
        <iframe id={"tidio-chat-code"} title={"Tidio Chat code"} style={{display:"none"}}></iframe>
        </body>
        </>
    );
}

function App() {
    const defaultRoute = "/";

    return (
        <Router>
            <Routes>
                {defaultRoute !== '/' && <Route path="/" element={<Navigate to={defaultRoute} replace />} />}
                <Route path="*" element={<AppContent />} />
            </Routes>
        </Router>
    );
}

export default App
