// Media plan per project — drives the gallery on each project detail page.
// `ratio`: wide = 16/9 (desktop screenshot), tall = 3/4 (mobile/vertical photo),
// reel = 9/16 (vertical video), square = 1/1 (logo / product / asset).
// Each slot renders as an elegant placeholder until a real file is added:
// set `src` (photo, imported from src/assets) or `videoSrc` (video, a
// path under public/) and it swaps in automatically.
import type { ImageMetadata } from 'astro';
import type { L } from './services';

import jdcargoDesktop from '../assets/projects/gallery/jdcargo-desktop.webp';
import jdcargoMobile from '../assets/projects/gallery/jdcargo-mobile.webp';
import jdcargoDetail from '../assets/projects/gallery/jdcargo-detail.webp';
import musclecarHome from '../assets/projects/gallery/musclecarchile-home.webp';
import musclecarDetail from '../assets/projects/gallery/musclecarchile-detail.webp';
import aracnidaHome from '../assets/projects/gallery/aracnida-home.webp';
import aracnidaMobile from '../assets/projects/gallery/aracnida-mobile.webp';
import aracnidaProduct from '../assets/projects/gallery/aracnida-product.webp';
import superlunchPackaging from '../assets/projects/gallery/superlunch-packaging.webp';
import superlunchIcon from '../assets/projects/gallery/superlunch-icon.webp';
import altitudeDesktop from '../assets/projects/gallery/altitude-desktop.webp';
import altitudeDns from '../assets/projects/gallery/altitude-dns.webp';
import chachaInstagram from '../assets/projects/gallery/chachapollo-instagram.webp';
import bell1 from '../assets/projects/gallery/bellcollege-1.webp';
import bell2 from '../assets/projects/gallery/bellcollege-2.webp';
import bell3 from '../assets/projects/gallery/bellcollege-3.webp';
import bell4 from '../assets/projects/gallery/bellcollege-4.webp';
import micro1 from '../assets/projects/gallery/microterapias-1.webp';
import micro2 from '../assets/projects/gallery/microterapias-2.webp';
import microInstagram from '../assets/projects/gallery/microterapias-instagram.webp';
import duocInstagram from '../assets/projects/gallery/duocuc-instagram.webp';
import duocAdmision from '../assets/projects/gallery/duocuc-admision.webp';
import duoc3 from '../assets/projects/gallery/duocuc-3.webp';
import bschool1 from '../assets/projects/gallery/bschool-1.webp';
import bschool2 from '../assets/projects/gallery/bschool-2.webp';
import bschool3 from '../assets/projects/gallery/bschool-3.webp';
import bschool4 from '../assets/projects/gallery/bschool-4.webp';
import aseocoolHome from '../assets/projects/gallery/aseocool-home.webp';
import aseocoolProductos from '../assets/projects/gallery/aseocool-productos.webp';
import kmMobile from '../assets/projects/gallery/kome-mobile.webp';
import kmCarta from '../assets/projects/gallery/kome-carta.webp';
import kmPromos from '../assets/projects/gallery/kome-promos.webp';
import kmRoll from '../assets/projects/gallery/kome-roll.webp';
import kmBurger from '../assets/projects/gallery/kome-burger.webp';
import kmGohan from '../assets/projects/gallery/kome-gohan.webp';
import dhMobile from '../assets/projects/gallery/dh-mobile.webp';
import dhCorte from '../assets/projects/gallery/dh-corte.webp';
import dhFade from '../assets/projects/gallery/dh-fade.webp';
import dhDesktop from '../assets/projects/dh-studio.webp';
import cgPlato from '../assets/projects/gallery/chunguang-plato.webp';
import cgChapsui from '../assets/projects/gallery/chunguang-chapsui.webp';
import cgMongoliana from '../assets/projects/gallery/chunguang-mongoliana.webp';
import cgFamiliar from '../assets/projects/gallery/chunguang-familiar.webp';
import cgArroz from '../assets/projects/gallery/chunguang-arroz.webp';
import cgSalon from '../assets/projects/gallery/chunguang-salon.webp';
import auRosa from '../assets/projects/gallery/auristal-rosa.webp';
import auFlor from '../assets/projects/gallery/auristal-flor.webp';
import auBuda from '../assets/projects/gallery/auristal-buda.webp';
import auLunas from '../assets/projects/gallery/auristal-lunas.webp';
import auFrasco from '../assets/projects/gallery/auristal-frasco.webp';
import auFatima from '../assets/projects/gallery/auristal-fatima.webp';
import rpBanner from '../assets/projects/gallery/regalonpet-banner.webp';
import rpAlfombra from '../assets/projects/gallery/regalonpet-alfombra.webp';
import rpPelota from '../assets/projects/gallery/regalonpet-pelota.webp';
import rpPlato from '../assets/projects/gallery/regalonpet-plato.webp';
import rpBebedero from '../assets/projects/gallery/regalonpet-bebedero.webp';
import rpBotella from '../assets/projects/gallery/regalonpet-botella.webp';
import esemPolera from '../assets/projects/gallery/esem-polera.webp';

export type MediaKind = 'photo' | 'video';
export type MediaRatio = 'wide' | 'tall' | 'reel' | 'square';

export interface MediaSlot {
  kind: MediaKind;
  ratio: MediaRatio;
  label: L;
  src?: ImageMetadata;
  videoSrc?: string;
}

export const PROJECT_MEDIA: Record<string, MediaSlot[]> = {
  'el-chacha-pollo': [
    { kind: 'video', ratio: 'reel', label: { es: 'Reel destacado', en: 'Featured reel' }, videoSrc: '/videos/chachapollo-reel1.mp4' },
    { kind: 'video', ratio: 'reel', label: { es: 'Reel de año nuevo', en: 'New Year reel' }, videoSrc: '/videos/chachapollo-reel2.mp4' },
    { kind: 'photo', ratio: 'reel', label: { es: 'Perfil de El Chacha Pollo', en: 'El Chacha Pollo profile' }, src: chachaInstagram },
  ],
  'jd-cargo-logistics': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Home del sitio (desktop)', en: 'Homepage (desktop)' }, src: jdcargoDesktop },
    { kind: 'photo', ratio: 'tall', label: { es: 'Vista móvil', en: 'Mobile view' }, src: jdcargoMobile },
    { kind: 'photo', ratio: 'square', label: { es: 'Detalle del puerto', en: 'Port detail' }, src: jdcargoDetail },
    { kind: 'video', ratio: 'wide', label: { es: 'Recorrido del sitio', en: 'Site walkthrough' }, videoSrc: '/videos/jdcargo-tour.mp4' },
  ],
  'altitude': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Sitio migrado (desktop)', en: 'Migrated site (desktop)' }, src: altitudeDesktop },
    { kind: 'photo', ratio: 'tall', label: { es: 'Vista móvil', en: 'Mobile view' } },
    { kind: 'photo', ratio: 'square', label: { es: 'Panel / DNS', en: 'Dashboard / DNS' }, src: altitudeDns },
  ],
  'musclecarchile': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Tienda (desktop)', en: 'Store (desktop)' }, src: musclecarHome },
    { kind: 'photo', ratio: 'wide', label: { es: 'Detalle de producto', en: 'Product detail' }, src: musclecarDetail },
  ],
  'aseocool': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Home del sitio (desktop)', en: 'Homepage (desktop)' }, src: aseocoolHome },
    { kind: 'photo', ratio: 'tall', label: { es: 'Catálogo de productos', en: 'Product catalog' }, src: aseocoolProductos },
    { kind: 'video', ratio: 'wide', label: { es: 'Recorrido del sitio', en: 'Site walkthrough' }, videoSrc: '/videos/aseocool-tour.mp4' },
  ],
  'aracnida-store': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Home de la tienda', en: 'Store homepage' }, src: aracnidaHome },
    { kind: 'photo', ratio: 'tall', label: { es: 'Ficha de producto (móvil)', en: 'Product page (mobile)' }, src: aracnidaMobile },
    { kind: 'photo', ratio: 'square', label: { es: 'Producto destacado', en: 'Featured product' }, src: aracnidaProduct },
    { kind: 'video', ratio: 'wide', label: { es: 'Proceso de compra', en: 'Checkout flow' }, videoSrc: '/videos/aracnida-compra.mp4' },
  ],
  'templo-votivo-maipu': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Afiche principal', en: 'Main poster' } },
    { kind: 'photo', ratio: 'square', label: { es: 'Pieza para redes 1', en: 'Social asset 1' } },
    { kind: 'photo', ratio: 'square', label: { es: 'Pieza para redes 2', en: 'Social asset 2' } },
    { kind: 'photo', ratio: 'tall', label: { es: 'Material impreso', en: 'Printed material' } },
  ],
  'bell-college': [
    { kind: 'photo', ratio: 'tall', label: { es: 'Afiche de admisión 2026', en: '2026 admissions poster' }, src: bell1 },
    { kind: 'photo', ratio: 'tall', label: { es: 'Pieza institucional 1', en: 'Institutional asset 1' }, src: bell2 },
    { kind: 'photo', ratio: 'tall', label: { es: 'Pieza institucional 2', en: 'Institutional asset 2' }, src: bell3 },
    { kind: 'photo', ratio: 'tall', label: { es: 'Pieza institucional 3', en: 'Institutional asset 3' }, src: bell4 },
  ],
  'superlunch': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Packaging aplicado', en: 'Applied packaging' }, src: superlunchPackaging },
    { kind: 'photo', ratio: 'square', label: { es: 'Ícono de marca', en: 'Brand icon' }, src: superlunchIcon },
  ],
  'microterapias': [
    { kind: 'photo', ratio: 'tall', label: { es: 'Pieza educativa 1', en: 'Educational asset 1' }, src: micro1 },
    { kind: 'photo', ratio: 'tall', label: { es: 'Pieza educativa 2', en: 'Educational asset 2' }, src: micro2 },
    { kind: 'photo', ratio: 'tall', label: { es: 'Cuenta de Instagram', en: 'Instagram account' }, src: microInstagram },
    { kind: 'video', ratio: 'reel', label: { es: 'Contenido en video', en: 'Video content' }, videoSrc: '/videos/microterapias-reel.mp4' },
  ],
  'duoc-uc': [
    { kind: 'photo', ratio: 'tall', label: { es: 'Cuenta oficial @duocuc_cl', en: '@duocuc_cl official account' }, src: duocInstagram },
    { kind: 'photo', ratio: 'tall', label: { es: 'Cuenta de admisión', en: 'Admissions account' }, src: duocAdmision },
    { kind: 'photo', ratio: 'tall', label: { es: 'Comunidad Hub House Maipú', en: 'Hub House Maipú community' }, src: duoc3 },
    { kind: 'video', ratio: 'reel', label: { es: 'Tour de campus', en: 'Campus tour' }, videoSrc: '/videos/duocuc-reel1.mp4' },
    { kind: 'video', ratio: 'reel', label: { es: 'Cuenta anual', en: 'Annual showcase' }, videoSrc: '/videos/duocuc-reel2.mp4' },
  ],
  'bschool': [
    { kind: 'photo', ratio: 'tall', label: { es: 'Admisión 2026', en: '2026 admissions' }, src: bschool1 },
    { kind: 'photo', ratio: 'tall', label: { es: 'Programa NEE-TEA', en: 'NEE-TEA program' }, src: bschool2 },
    { kind: 'photo', ratio: 'tall', label: { es: 'Pieza de marca 1', en: 'Brand asset 1' }, src: bschool3 },
    { kind: 'photo', ratio: 'tall', label: { es: 'Pieza de marca 2', en: 'Brand asset 2' }, src: bschool4 },
  ],
  'kome-sushi': [
    { kind: 'photo', ratio: 'wide', label: { es: 'La carta, por categorías', en: 'The menu, by category' }, src: kmCarta },
    { kind: 'photo', ratio: 'tall', label: { es: 'Así se ve en el teléfono', en: 'How it looks on a phone' }, src: kmMobile },
    { kind: 'photo', ratio: 'tall', label: { es: 'Rolls envueltos en palta', en: 'Avocado-wrapped rolls' }, src: kmRoll },
    { kind: 'photo', ratio: 'wide', label: { es: 'Promos destacadas', en: 'Featured deals' }, src: kmPromos },
    { kind: 'photo', ratio: 'tall', label: { es: 'Sushi burger', en: 'Sushi burger' }, src: kmBurger },
    { kind: 'photo', ratio: 'tall', label: { es: 'Gohan de camarón', en: 'Shrimp gohan' }, src: kmGohan },
  ],
  'dh-studio': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Portada del sitio', en: 'Site hero' }, src: dhDesktop },
    { kind: 'photo', ratio: 'tall', label: { es: 'Versión para teléfono', en: 'Phone version' }, src: dhMobile },
    { kind: 'photo', ratio: 'tall', label: { es: 'Vincent Herrera trabajando', en: 'Vincent Herrera at work' }, src: dhCorte },
    { kind: 'photo', ratio: 'tall', label: { es: 'Trabajo de color y fade', en: 'Colour and fade work' }, src: dhFade },
  ],
  'chun-guang': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Plato de la casa', en: 'House dish' }, src: cgPlato },
    { kind: 'photo', ratio: 'tall', label: { es: 'Chapsui', en: 'Chop suey' }, src: cgChapsui },
    { kind: 'photo', ratio: 'tall', label: { es: 'Carne mongoliana', en: 'Mongolian beef' }, src: cgMongoliana },
    { kind: 'photo', ratio: 'wide', label: { es: 'Menú familiar', en: 'Family menu' }, src: cgFamiliar },
    { kind: 'photo', ratio: 'square', label: { es: 'Arroz venezolano', en: 'Venezuelan rice' }, src: cgArroz },
    { kind: 'photo', ratio: 'wide', label: { es: 'El salón del restaurante', en: 'The dining room' }, src: cgSalon },
  ],
  auristal: [
    { kind: 'photo', ratio: 'tall', label: { es: 'Vela rosa', en: 'Rose candle' }, src: auRosa },
    { kind: 'photo', ratio: 'tall', label: { es: 'Vela flor', en: 'Flower candle' }, src: auFlor },
    { kind: 'photo', ratio: 'square', label: { es: 'Mini Buda', en: 'Mini Buddha' }, src: auBuda },
    { kind: 'photo', ratio: 'wide', label: { es: 'Pack de lunas', en: 'Moon set' }, src: auLunas },
    { kind: 'photo', ratio: 'tall', label: { es: 'Vela en frasco', en: 'Jar candle' }, src: auFrasco },
    { kind: 'photo', ratio: 'square', label: { es: 'Mano de Fátima', en: 'Hand of Fatima' }, src: auFatima },
  ],
  esem000: [
    { kind: 'video', ratio: 'reel', label: { es: 'Reel en la calle', en: 'Street reel' }, videoSrc: '/videos/esem-reel1.mp4' },
    { kind: 'video', ratio: 'reel', label: { es: 'Reel de producto', en: 'Product reel' }, videoSrc: '/videos/esem-reel2.mp4' },
    { kind: 'photo', ratio: 'tall', label: { es: 'Fotografía de producto', en: 'Product photography' }, src: esemPolera },
  ],
  'regalon-pet': [
    { kind: 'photo', ratio: 'wide', label: { es: 'Portada de la tienda', en: 'Store hero' }, src: rpBanner },
    { kind: 'photo', ratio: 'square', label: { es: 'Alfombra olfativa', en: 'Snuffle mat' }, src: rpAlfombra },
    { kind: 'photo', ratio: 'square', label: { es: 'Pelota 3 en 1', en: '3-in-1 ball' }, src: rpPelota },
    { kind: 'photo', ratio: 'square', label: { es: 'Plato anti-estrés', en: 'Slow feeder bowl' }, src: rpPlato },
    { kind: 'photo', ratio: 'tall', label: { es: 'Bebedero automático', en: 'Automatic waterer' }, src: rpBebedero },
    { kind: 'photo', ratio: 'tall', label: { es: 'Botella de paseo', en: 'Walk bottle' }, src: rpBotella },
  ],
};
