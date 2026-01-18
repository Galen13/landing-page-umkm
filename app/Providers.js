'use client';

import { ThemeProvider } from 'styled-components';
import StyledComponentsRegistry from './registry';

// Define theme locally to avoid using tokens/themes.js
const theme = {
    colors: {
        primary: "#3B82F6",
        primaryAlpha: "rgba(59,130,246,.15)",
        text: "#111827",
        softBg: "#F3F4F6",
        softBgHover: "#E5E7EB",
        softBorder: "#E5E7EB",
        barBg: "#FFFFFF", // White for cleaner look on landing page
        sidebarBg: "#F9FAFB",
    },
};

export default function Providers({ children }) {
    return (
        <StyledComponentsRegistry>
            <ThemeProvider theme={theme}>
                {children}
            </ThemeProvider>
        </StyledComponentsRegistry>
    );
}
