import React from 'react'
import type { JSX } from 'react/jsx-runtime'



        type IconBoxData = {
            title: string;
            description: string;
        };
    
// Component

        function IconBox({ dataId }: { dataId: string }) {
            const { title, description } = getIconBoxData(dataId);

            return (
                <div className={"elementor-widget-container"}>
                    <div className={"elementor-icon-box-wrapper"}>
                        <div className={"elementor-icon-box-content"}>
                            <h3 className={"elementor-icon-box-title"}>
                                <span>{title}</span>
                            </h3>
                            <p className={"elementor-icon-box-description"}>
                                {description}
                            </p>
                        </div>
                    </div>
                </div>
            );
        }
    


        function getIconBoxData(id: string): IconBoxData {
            const key = String(id);

            const data: Record<string, IconBoxData> = {
                "0": {
                    title: "\n     Local Expertise ",
                    description: "\n     Our knowledgeable and enthusiastic guides share their passion for Africa, bringing its incredible wildlife, stunning landscapes and vibrant cultures to life.\n     "
                },
                "1": {
                    title: "\n     Travel in Comfort, Arrive with Ease ",
                    description: "\n     We handle everything -transport, fees, and details- so you can simply enjoy.\n     "
                },
                "2": {
                    title: "\n     Tailored Experiences ",
                    description: "\n     Flexible tours designed for solo travellers, families, groups, and adventure seekers.\n     "
                },
                "3": {
                    title: "\n     Reliable Service ",
                    description: "\n     Punctual, dependable transport to get you where you need to be, on time.\n     "
                },
                "4": {
                    title: "\n     Safety First ",
                    description: "\n     Modern, insured vehicles for a smooth and stress-free journey.\n     "
                },
                "5": {
                    title: "\n     Transparent Pricing ",
                    description: "\n     Fair, competitive rates with no hidden fees, just great value. "
                }
            };

            return Object.prototype.hasOwnProperty.call(data, key)
                ? data[key]
                : data["0"];
        }
    

export default IconBox
