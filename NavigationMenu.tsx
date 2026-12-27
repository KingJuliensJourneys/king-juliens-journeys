import React from 'react'
import type { JSX } from 'react/jsx-runtime'

import SubmenuLink from './SubmenuLink.tsx'
import DropdownSubmenu from './DropdownSubmenu.tsx'


// Component

        function NavigationMenu() {
            return (
                <ul id="menu-1-878cd9a" className="elementor-nav-menu">
                    <NavigationItem
                        label="Home"
                        itemClassName="menu-item-type-custom menu-item-object-custom current-menu-item current_page_item menu-item-home menu-item-6550"
                        isActive={true}
                    />
                    <NavigationItem
                        label="About"
                        itemClassName="menu-item-type-post_type menu-item-object-page menu-item-5023"
                        isActive={false}
                    />
                    <NavigationDropdownItem
                        label="Services"
                        itemType="custom"
                        itemId="5228"
                        linkId="sm-17983225949282378-1"
                        submenuId="sm-17983225949282378-2"
                        isAnchor={true}
                    />
                    <NavigationDropdownItem
                        label="Contact Us"
                        itemType="post_type"
                        itemId="3241"
                        linkId="sm-17983225949282378-3"
                        submenuId="sm-17983225949282378-4"
                        isAnchor={false}
                    />
                </ul>
            );
        }
    

// Subcomponents

        function NavigationItem({
            label,
            itemClassName,
            isActive = false
        }: {
            label: string;
            itemClassName: string;
            isActive?: boolean;
        }) {
            return (
                <li className={`menu-item ${itemClassName}`}>
                    <a className={`elementor-item${isActive ? " elementor-item-active" : ""}`}>
                        {label}
                    </a>
                </li>
            );
        }

        function NavigationDropdownItem({
            label,
            itemType,
            itemId,
            linkId,
            submenuId,
            isAnchor
        }: {
            label: string;
            itemType: "custom" | "post_type";
            itemId: string;
            linkId: string;
            submenuId: string;
            isAnchor: boolean;
        }) {
            const objectType = itemType === "custom" ? "custom" : "page";

            return (
                <li className={`menu-item menu-item-type-${itemType} menu-item-object-${objectType} menu-item-has-children menu-item-${itemId}`}>
                    <SubmenuLink
                        label={label}
                        id={linkId}
                        isAnchor={isAnchor}
                    />
                    <DropdownSubmenu id={submenuId} />
                </li>
            );
        }
    

export default NavigationMenu
