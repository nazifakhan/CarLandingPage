# Fix: Hardcoded localhost API URLs for Vercel Deployment

## Steps

- [x] 1. Create TODO.md
- [x] 2. Update `src/services/api.js` - Export `BASE_URL` constant using `VITE_API_URL` env variable
- [x] 3. Update `src/components/Banner.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 4. Update `src/components/FeaturedCars.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 5. Update `src/components/Collection.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 6. Update `src/components/Counter.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 7. Update `src/components/ReachUs.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 8. Update `src/components/Heritage.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 9. Update `src/components/CarDetails.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 10. Update `src/components/Contact.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 11. Update `src/forms/contact/ContactForm.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 12. Update `src/forms/counter/CounterForm.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 13. Update `src/forms/reachus/ReachUsForm.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 14. Update `src/forms/banner/BannerForm.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 15. Update `src/forms/car/CarForm.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 16. Update `src/forms/info/InfoForm.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 17. Update `src/pages/DashboardHome.jsx` - Replace hardcoded localhost with BASE_URL
- [x] 18. Create `vercel.json` for SPA routing
- [x] 19. Verify changes and build (build succeeded)

