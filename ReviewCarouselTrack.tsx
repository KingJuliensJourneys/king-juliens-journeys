import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import ReviewCarousel from './ReviewCarousel.tsx'
import CarouselTrack from './CarouselTrack.tsx'


// Component

        function ReviewCarouselTrack({ offset = 0 }: { offset?: number }) {
            const reviews = [
                {
                    title: "Best tour to do for short visits to Johannesburg",
                    content: "Ultimate Johannesburg is a packed Tour perfect for 1st timers to Jo'burg. I chose the option for included tickets for maximum convenience. Tsholo, our guide, gave lots and lots of information and managed time well to cover what is stated in the Itinerary...",
                    reviewerName: "M D",
                    visitDate: "April 2026"
                },
                {
                    title: "Wonderful Bespoke experience",
                    content: "We had a wonderful bespoke private Johannesburg tour. Tsholo was a great tour guide and we felt safe hands with his driving and comfortable in the roomy and sturdy vehicle. We sent through a wish list of places we wanted to go to - not usually on the tourist map...",
                    reviewerName: "Journeyer9",
                    visitDate: "February 2026"
                },
                {
                    title: "Excellent tour in Johannesburg & Soweto",
                    content: "Mo was an excellent guide — his explanations were clear and easy to understand, and he took us to hidden spots that only locals know. Thanks to him, we had an amazing day. Highly recommended if you are joining a tour in Johannesburg.",
                    reviewerName: "Keiko F",
                    visitDate: "February 2026"
                },
                {
                    title: "Johannesburg layover tour",
                    content: "We had a 7-hour layover in Jo-Burg so booked a private tour of the city instead of sitting at the airport. Mo was fantastic! We went to Mandela‘s former house, took a tour of the former prison at Constitution Hill, visited South Africa‘s Supreme Court, and had a short art tour...",
                    reviewerName: "Hella B",
                    visitDate: "September 2025"
                },
                {
                    title: "Best Guides in SA!",
                    content: "I’m so grateful for Stephenson Adventures! They are so accommodating - even on last minute requests. I’ve used them for tours for myself and group tours. We receive professional care at all times. Thank you, SA!",
                    reviewerName: "KimberlyTN",
                    visitDate: "October 2025"
                }
            ];

            return (
                <div
                    className="carousel-track"
                    id="carouselTrack"
                    style={{ transform: `translateX(${offset}px)` }}
                >
                    {reviews.map((review) => (
                        <ReviewCard
                            key={review.reviewerName}
                            title={review.title}
                            content={review.content}
                            reviewerName={review.reviewerName}
                            visitDate={review.visitDate}
                        />
                    ))}
                </div>
            );
        }
    

// Subcomponents

        function ReviewCard({
            title,
            content,
            reviewerName,
            visitDate
        }: {
            title: string;
            content: string;
            reviewerName: string;
            visitDate: string;
        }) {
            return (
                <div className="review-card">
                    <div className="stars">
                        ★★★★★
                    </div>
                    <h3 className="review-title">
                        {title}
                    </h3>
                    <p className="review-content">
                        {`"${content}"`}
                    </p>
                    <div className="review-footer">
                        <span className="reviewer-name">
                            {reviewerName}
                        </span>
                        <span className="review-date">
                            {`Visited ${visitDate}`}
                        </span>
                    </div>
                </div>
            );
        }
    

export default ReviewCarouselTrack
