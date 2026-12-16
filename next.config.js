/** @type {import('next').NextConfig} */
// Keep development assets separate from production builds so a build cannot
// invalidate the CSS and JavaScript served by a running development server.
const nextConfig = { distDir: process.env.NODE_ENV === 'development' ? '.next-dev' : '.next' };
module.exports = nextConfig;
