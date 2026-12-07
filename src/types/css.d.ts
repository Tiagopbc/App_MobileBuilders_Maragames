// Import de CSS só para efeito colateral (o `@/global.css` do tema, na web).
// O Expo gera essa declaração no expo-env.d.ts, que fica fora do git; sem ela,
// `npm run tipos` falha num clone novo antes do primeiro `expo start`.
declare module '*.css';
