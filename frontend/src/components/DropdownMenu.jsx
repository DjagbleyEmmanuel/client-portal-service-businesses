import React, { useState, useRef, useEffect } from 'react';
import { createPortal } from 'react-dom';

const DropdownMenu = ({ trigger, children, align = 'right' }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [position, setPosition] = useState({ top: 0, left: 0 });
    const triggerRef = useRef(null);
    const menuRef = useRef(null);

    useEffect(() => {
        const handleClickOutside = (event) => {
            if (menuRef.current && !menuRef.current.contains(event.target) &&
                triggerRef.current && !triggerRef.current.contains(event.target)) {
                setIsOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === 'Escape') {
                setIsOpen(false);
            }
        };

        const handleScroll = () => {
            if (isOpen) {
                updatePosition();
            }
        };

        document.addEventListener('mousedown', handleClickOutside);
        document.addEventListener('keydown', handleEscape);
        window.addEventListener('scroll', handleScroll, true);

        return () => {
            document.removeEventListener('mousedown', handleClickOutside);
            document.removeEventListener('keydown', handleEscape);
            window.removeEventListener('scroll', handleScroll, true);
        };
    }, [isOpen]);

    const updatePosition = () => {
        if (triggerRef.current) {
            const rect = triggerRef.current.getBoundingClientRect();
            const menuWidth = 192; // w-48 = 12rem = 192px
            const menuHeight = 200; // Estimated max height

            // Check if menu would go off screen
            const spaceBelow = window.innerHeight - rect.bottom;
            const spaceAbove = rect.top;
            const spaceRight = window.innerWidth - rect.right;

            let top = rect.bottom + 8;
            let left = align === 'right' ? rect.right - menuWidth : rect.left;

            // If not enough space below, show above
            if (spaceBelow < menuHeight && spaceAbove > spaceBelow) {
                top = rect.top - menuHeight - 8;
            }

            // Keep within viewport horizontally
            if (left < 8) left = 8;
            if (left + menuWidth > window.innerWidth - 8) {
                left = window.innerWidth - menuWidth - 8;
            }

            setPosition({ top, left });
        }
    };

    const handleToggle = (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!isOpen) {
            updatePosition();
        }
        setIsOpen(!isOpen);
    };

    const handleItemClick = (e, onClick) => {
        e.preventDefault();
        e.stopPropagation();
        setIsOpen(false);
        if (onClick) {
            onClick(e);
        }
    };

    return (
        <>
            <div ref={triggerRef} onClick={handleToggle} style={{ cursor: 'pointer' }}>
                {trigger}
            </div>

            {isOpen && createPortal(
                <div
                    ref={menuRef}
                    className="fixed w-48 bg-white rounded-xl shadow-2xl border border-gray-100 py-2 animate-fade-in"
                    style={{
                        top: position.top,
                        left: position.left,
                        zIndex: 9999,
                        maxHeight: 'calc(100vh - 32px)',
                        overflowY: 'auto'
                    }}
                    onClick={(e) => e.stopPropagation()}
                >
                    {React.Children.map(children, (child) => {
                        if (!child) return null;
                        if (child.type === DropdownDivider) return child;
                        return React.cloneElement(child, {
                            onClick: (e) => handleItemClick(e, child.props.onClick)
                        });
                    })}
                </div>,
                document.body
            )}
        </>
    );
};

const DropdownItem = ({ icon, children, onClick, danger = false }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm font-medium transition-colors ${danger
                ? 'text-red-600 hover:bg-red-50'
                : 'text-gray-700 hover:bg-gray-50 hover:text-blue-600'
            }`}
    >
        {icon && <span className={danger ? 'text-red-400' : 'text-gray-400'}>{icon}</span>}
        {children}
    </button>
);

const DropdownDivider = () => (
    <div className="my-2 border-t border-gray-100" />
);

export { DropdownMenu, DropdownItem, DropdownDivider };
