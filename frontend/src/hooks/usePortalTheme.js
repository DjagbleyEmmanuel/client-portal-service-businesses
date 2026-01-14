import { useEffect } from 'react';

/**
 * Custom hook to apply portal branding settings as CSS variables.
 * @param {Object} portal - The portal object containing branding settings.
 */
export const usePortalTheme = (portal) => {
    useEffect(() => {
        if (portal) {
            const root = document.documentElement;

            // Set CSS variables for colors
            root.style.setProperty('--color-primary', portal.primary_color || '#3B82F6');
            root.style.setProperty('--color-secondary', portal.secondary_color || '#10B981');

            // Set font family
            const fontFamily = portal.font_family || 'Inter';
            root.style.setProperty('--font-family', fontFamily);

            // Load Google Font dynamically if not Inter
            if (fontFamily !== 'Inter') {
                const fontLink = document.getElementById('dynamic-font');
                if (fontLink) {
                    fontLink.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(' ', '+')}&display=swap`;
                } else {
                    const link = document.createElement('link');
                    link.id = 'dynamic-font';
                    link.rel = 'stylesheet';
                    link.href = `https://fonts.googleapis.com/css2?family=${fontFamily.replace(' ', '+')}&display=swap`;
                    document.head.appendChild(link);
                }
            }
        }
    }, [portal]);
};

export default usePortalTheme;
